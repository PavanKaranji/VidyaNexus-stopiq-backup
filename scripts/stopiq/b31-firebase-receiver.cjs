// Optional full local path for the revocation drill; never accepts a non-demo endpoint.
const assert=require('node:assert/strict');
module.exports=async function setup({store,S,subject,signing}){
 if(process.env.GCLOUD_PROJECT!=='demo-stopiq')throw Error('demo project required');
 for(const k of ['FIRESTORE_EMULATOR_HOST','FIREBASE_AUTH_EMULATOR_HOST','FIREBASE_DATABASE_EMULATOR_HOST'])if(!/^127\.0\.0\.1:\d+$/.test(process.env[k]??''))throw Error('loopback emulators required');
 const base='../../../StopIq/functions/';
 const fromStopiq=require('node:module').createRequire(require('node:path').resolve(__dirname,base+'package.json'));
 const {initializeApp}=fromStopiq('firebase-admin/app');
 const {getFirestore}=fromStopiq('firebase-admin/firestore');
 const {getDatabase}=fromStopiq('firebase-admin/database');
 const {getAuth}=fromStopiq('firebase-admin/auth');
 const {IdentityBridge,emulatorTokenSigner,mintShortCustomToken}=require(base+'lib/erp/bridge');
 const {OutboxReceiver}=require(base+'lib/erp/inbound');
 const app=initializeApp({projectId:'demo-stopiq',databaseURL:'https://demo-stopiq-default-rtdb.firebaseio.com'},'b31-pg-drill');
 const db=getFirestore(app,'transport'),rt=getDatabase(app),auth=getAuth(app),uid=`vn_${subject}`,signer=emulatorTokenSigner();
 await auth.createUser({uid});await db.doc(`erpSyncScopes/${S.tenantId}_${S.branchId}`).set({...S,enabled:true});
 const current=()=>store.transaction(tx=>tx.identity(S,subject));
 const bridge=new IdentityBridge(db,rt,auth,signing.publicKeys,'stopiq:demo-stopiq',current,async()=>{},signer);
 const receiver=new OutboxReceiver(db,signing.publicKeys,'stopiq:demo-stopiq',async()=>{},async()=>bridge.invalidate(await current()));
 let token;
 const read=()=>fetch(`http://${process.env.FIREBASE_DATABASE_EMULATOR_HOST}/liveTrips/${S.tenantId}/b31sql/position.json?ns=demo-stopiq-default-rtdb&auth=${encodeURIComponent(token)}`);
 return {
  async arm(){
   const identity=await current(),grant={...identity,active:true,grantId:'synthetic-b31',expiresAt:Date.now()+300000};
   await db.doc(`bridgeAccess/${uid}`).set(grant);await rt.ref(`bridgeAccess/${uid}`).set(grant);
   await rt.ref(`liveTrips/${S.tenantId}/b31sql`).set({access:{...S,driverId:uid,status:'active',expiresAt:Date.now()+3600000},position:{lat:1,lng:1}});
   const customToken=await mintShortCustomToken(signer,uid,{transport:{...S,role:'driver',grantId:grant.grantId,expiresAt:grant.expiresAt}},Math.floor(Date.now()/1000));
   const response=await fetch(`http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=synthetic`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token:customToken,returnSecureToken:true})});assert.equal(response.status,200);token=(await response.json()).idToken;
   assert.equal((await read()).status,200);
  },
  async receive(signedEvent){await receiver.receive(signedEvent);assert.equal((await read()).status,401);},
  async close(){await auth.deleteUser(uid);await app.delete();}
 };
};
