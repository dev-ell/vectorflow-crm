package com.vector.ui.service;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.vector.ui.conf.feign.UserControllerFeignClient;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {
    private final UserControllerFeignClient userControllerFeignClient;

    public Long setDefaultOrgOfUser(Long orgId) {

        try {
            ResponseEntity<Long> response = userControllerFeignClient.setUserDefaultOrgId(orgId);

            return response.getBody();
        } catch (Exception e) {
            log.error("CAE while setting user's default org: {}", orgId, e);
        }

        return null;

    }

}
