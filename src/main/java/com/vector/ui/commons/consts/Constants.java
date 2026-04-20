package com.vector.ui.commons.consts;

import lombok.experimental.UtilityClass;

@UtilityClass
public class Constants {

    public static final String AUTH_HEADER_BEARER = "Bearer";
    public static final String AUTH_HEADER_BASIC = "Basic";
    public static final String AUTH_HEADER_USER_TOKEN = "ut";

    public static final String HTTP_SCHEME = "http";
    public static final String HTTPS_SCHEME = "https";

    // AWS Bucket
    public static final String CLM_S3_BUCKET = "vector-docs";
    public static final String CLM_S3_PUBLIC_BASE_URL = "https://vector-docs.s3.ap-south-1.amazonaws.com/";
    public static final String CLM_S3_PATH_TEMPLATE_ICON = "templates/media/icon";
    public static final String CLM_QUEUE_MODULE_DATA_BULK_IMPORT = "clm.queue.module-data-bulk-imports";
}
