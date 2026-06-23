import 'dart:io';

import 'package:file_picker/file_picker.dart';
import 'package:firebase_storage/firebase_storage.dart';

class StorageUploadResult {
  const StorageUploadResult({
    required this.downloadUrl,
    required this.fileName,
    required this.storagePath,
    required this.sizeBytes,
  });

  final String downloadUrl;
  final String fileName;
  final String storagePath;
  final int sizeBytes;
}

class StorageService {
  StorageService._();

  static final StorageService instance = StorageService._();

  Future<StorageUploadResult?> pickAndUploadClassMaterial({
    required String organizationId,
    required String branchId,
    required String classId,
    required String uploaderId,
    required String category,
  }) async {
    final picked = await FilePicker.platform.pickFiles(
      allowMultiple: false,
      type: FileType.custom,
      allowedExtensions: const ['pdf', 'png', 'jpg', 'jpeg'],
      withData: true,
    );
    if (picked == null || picked.files.isEmpty) {
      return null;
    }

    final file = picked.files.single;
    final safeName = _safeName(file.name);
    final timestamp = DateTime.now().millisecondsSinceEpoch;
    final storagePath =
        'organizations/$organizationId/branches/$branchId/classes/$classId/$category/$uploaderId-$timestamp-$safeName';
    final reference = FirebaseStorage.instance.ref(storagePath);
    final metadata = SettableMetadata(
      contentType: _contentTypeFor(file.extension),
      customMetadata: {
        'branchId': branchId,
        'classId': classId,
        'uploadedBy': uploaderId,
        'category': category,
      },
    );

    if (file.bytes != null) {
      await reference.putData(file.bytes!, metadata);
    } else if (file.path != null) {
      await reference.putFile(File(file.path!), metadata);
    } else {
      throw Exception('Selected file could not be read on this device.');
    }

    return StorageUploadResult(
      downloadUrl: await reference.getDownloadURL(),
      fileName: file.name,
      storagePath: storagePath,
      sizeBytes: file.size,
    );
  }

  String _safeName(String input) {
    return input
        .trim()
        .replaceAll(RegExp(r'[^a-zA-Z0-9._-]+'), '-')
        .replaceAll(RegExp(r'-{2,}'), '-');
  }

  String _contentTypeFor(String? extension) {
    switch ((extension ?? '').toLowerCase()) {
      case 'pdf':
        return 'application/pdf';
      case 'png':
        return 'image/png';
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      default:
        return 'application/octet-stream';
    }
  }
}
