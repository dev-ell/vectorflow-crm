package com.vector.ui.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.vector.ui.commons.dto.org.OrganizationDto;
import com.vector.ui.conf.feign.ApiServerFeignClient;
import com.vector.ui.service.OrgService;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class OrgServiceImpl implements OrgService {

    @Autowired
    private ApiServerFeignClient apiServerFeignClient;

    @Override
    public OrganizationDto createOrg(OrganizationDto orgCreationFormDto) {

        try {
            ResponseEntity<OrganizationDto> org = apiServerFeignClient.createOrg(orgCreationFormDto);
            return org.getBody();
        } catch (Exception e) {
            log.error("CAE while creating org with details: {}", orgCreationFormDto, e);
        }
        return null;
    }

}
