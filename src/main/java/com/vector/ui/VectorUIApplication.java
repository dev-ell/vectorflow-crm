package com.vector.ui;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.openfeign.EnableFeignClients;

@EnableCaching
@EnableFeignClients(basePackages = { "com.vector" })
@SpringBootApplication(scanBasePackages = { "com.vector.ui" })
// @EntityScan(basePackages = { "com.vector" })
// @EnableJpaRepositories(basePackages = { "com.vector" })
public class VectorUIApplication {

    public static void main(String[] args) {

        SpringApplication.run(VectorUIApplication.class, args);
    }
}
