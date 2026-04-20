package com.vector.ui.conf.feign.conf;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.context.annotation.Bean;

import org.springframework.context.annotation.Configuration;

import com.vector.ui.commons.consts.StringConsts;

import feign.RequestInterceptor;

@Configuration
public class AuthApiServerFeignClientConfig {

    // @Bean
    RequestInterceptor requestInterceptor() {
        return requestTemplate -> {

            // TODO Abhinav - i am not sure why are we doing this, need to check
            // Modify the params as commas separated in case list params passed
            Map<String, Collection<String>> queries = requestTemplate.queries().entrySet().stream()
                    .collect(Collectors.toMap(Map.Entry::getKey, entry -> {
                        if (entry.getValue().size() > 1) {
                            return List.of(String.join(StringConsts.COMMA, entry.getValue()));
                        }

                        return entry.getValue();
                    }));

            requestTemplate.queries(null);
            requestTemplate.queries(queries);

        };
    }

}
