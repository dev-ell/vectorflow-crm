package com.vector.ui.conf;

import javax.net.ssl.SSLContext;

import org.apache.http.ssl.SSLContextBuilder;
import org.apache.http.ssl.TrustStrategy;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

import com.amazonaws.auth.DefaultAWSCredentialsProviderChain;
import com.amazonaws.regions.Regions;
import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.AmazonS3ClientBuilder;

@Configuration
public class BeanInitializer {

    // @Bean
    // RestTemplate restTemplate() throws Exception {
    //     // return new RestTemplate(getClientHttpRequestFactory);
    //     return new RestTemplate();
    // }

    // private ClientHttpRequestFactory getClientHttpRequestFactory() throws
    // Exception {
    // HttpComponentsClientHttpRequestFactory clientHttpRequestFactory = new
    // HttpComponentsClientHttpRequestFactory();
    // clientHttpRequestFactory.setReadTimeout(60 * 100);
    // clientHttpRequestFactory.setConnectTimeout(60 * 100);
    // clientHttpRequestFactory.setHttpClient(HttpClientBuilder.create().useSystemProperties()
    // .setSSLSocketFactory(new
    // SSLConnectionSocketFactory(getSSLContext())).build());
    // return clientHttpRequestFactory;
    // }
}
