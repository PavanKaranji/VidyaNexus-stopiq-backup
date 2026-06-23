export declare const ONBOARDING_STEPS: readonly [{
    readonly key: "ORGANIZATION_CREATED";
    readonly label: "Organization created";
}, {
    readonly key: "BRANCH_CREATED";
    readonly label: "Branch created";
}, {
    readonly key: "ROLE_ASSIGNMENT_COMPLETED";
    readonly label: "Principal and accountant assigned";
}, {
    readonly key: "ACADEMIC_YEAR_CREATED";
    readonly label: "Academic year created";
}, {
    readonly key: "CLASSES_CONFIGURED";
    readonly label: "Classes configured";
}, {
    readonly key: "FEES_CONFIGURED";
    readonly label: "Fee configuration completed";
}, {
    readonly key: "TIMETABLE_CONFIGURED";
    readonly label: "Timetable configured";
}, {
    readonly key: "HOLIDAYS_CONFIGURED";
    readonly label: "Holidays configured";
}];
export type OnboardingStepKey = (typeof ONBOARDING_STEPS)[number]['key'];
