package com.vector.ui.aws.client;

import java.io.FileNotFoundException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.NotNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.model.CannedAccessControlList;
import com.amazonaws.services.s3.model.CopyObjectRequest;
import com.amazonaws.services.s3.model.ListObjectsRequest;
import com.amazonaws.services.s3.model.ObjectListing;
import com.amazonaws.services.s3.model.ObjectMetadata;
import com.amazonaws.services.s3.model.PutObjectRequest;
import com.amazonaws.services.s3.model.S3ObjectSummary;
import com.vector.ui.commons.consts.Constants;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.util.TimeUtils;

// @Component
public class AwsS3StorageService {

    @NotNull
    @Value("${vector.aws-s3.bucket}")
    private String s3Bucket;

    @Autowired
    private AmazonS3 s3Client;

    private static final String FILE_UPLOAD_PATH_PATTERN = "%s/%s/%s";

    public String uploadIncomingMedia(MultipartFile file, Boolean isPubliclyAccessible, String folder, UserDTO userDetails)
            throws Exception {
        String contentType = file.getContentType();
        long contentLength = file.getSize();
        return uploadIncomingMedia(file.getInputStream(), file.getOriginalFilename(), contentType, contentLength, isPubliclyAccessible,
                folder);
    }

    public String uploadIncomingMedia(InputStream inputStream, String title, String contentType, long contentLength,
            Boolean isPubliclyAccessible, String folder) {
        String key = String.format(FILE_UPLOAD_PATH_PATTERN, folder, TimeUtils.getCurrentTimeInMilliSec(), title);
        return uploadFile(s3Bucket, key, inputStream, contentType, contentLength, isPubliclyAccessible);
    }

    private String uploadFile(String bucket, String key, InputStream is, String contentType, long contentLength,
            Boolean isPubliclyAccessible) {
        ObjectMetadata objectMetaData = new ObjectMetadata();
        objectMetaData.setContentType(contentType);
        objectMetaData.setContentLength(contentLength);
        key = cleanKey(key);
        PutObjectRequest request = new PutObjectRequest(bucket, key, is, objectMetaData);
        if (Boolean.TRUE.equals(isPubliclyAccessible)) {
            request.setCannedAcl(CannedAccessControlList.PublicRead);
        }
        s3Client.putObject(request);
        return Constants.CLM_S3_PUBLIC_BASE_URL + key;
    }

    private String cleanKey(String key) {
        return org.springframework.util.StringUtils.cleanPath(key.replaceAll("[^a-zA-Z0-9_\\.\\-/]", "_"));
    }

    public List<String> getFilesFromS3(String folder) {
        ListObjectsRequest listObjectsRequest = new ListObjectsRequest().withBucketName(s3Bucket);
        List<String> keys = new ArrayList<>();
        ObjectListing objects = s3Client.listObjects(listObjectsRequest);
        while (true) {
            List<S3ObjectSummary> objectSummaries = objects.getObjectSummaries();
            if (objectSummaries.isEmpty()) {
                break;
            }
            for (S3ObjectSummary item : objectSummaries) {
                if (!item.getKey().endsWith("/"))
                    keys.add(item.getKey());
            }
            objects = s3Client.listNextBatchOfObjects(objects);
        }
        return keys;
    }

    public String moveFile(String source, String destination) throws FileNotFoundException {
        source = source.replaceFirst(Constants.CLM_S3_PUBLIC_BASE_URL, "");
        boolean exist = s3Client.doesObjectExist(s3Bucket, source);
        if (Boolean.TRUE.equals(exist)) {
            CopyObjectRequest copyRequest = new CopyObjectRequest();
            copyRequest.setCannedAccessControlList(CannedAccessControlList.PublicRead);
            copyRequest.setDestinationBucketName(s3Bucket);
            copyRequest.setSourceBucketName(s3Bucket);
            copyRequest.setSourceKey(source);
            copyRequest.setDestinationKey(destination);
            s3Client.copyObject(copyRequest);
            deleteFile(source);
            return Constants.CLM_S3_PUBLIC_BASE_URL + destination;
        }
        throw new FileNotFoundException("File does not exists or already deleted");
    }

    public void deleteFile(String fileName) {
        fileName = fileName.replaceFirst(Constants.CLM_S3_PUBLIC_BASE_URL, "");
        boolean exist = s3Client.doesObjectExist(s3Bucket, fileName);
        if (Boolean.TRUE.equals(exist)) {
            s3Client.deleteObject(s3Bucket, fileName);
        }
    }

    public long getFileSize(String fileName) {
        ObjectMetadata objectMetadata = s3Client.getObjectMetadata(s3Bucket, fileName);
        return objectMetadata.getContentLength();
    }
}
