package com.vector.ui.conf.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.vector.ui.commons.util.Mappings;
import com.vector.ui.conf.feign.conf.ApiServerFeignClientConfig;

@FeignClient(name = "clm-api-server", url = "http://localhost:8000", configuration = ApiServerFeignClientConfig.class, contextId = "clmApiClientUserController")
public interface UserControllerFeignClient {

    @PostMapping(value = Mappings.User.ORG_DEFAULT)
    public ResponseEntity<Long> setUserDefaultOrgId(@RequestParam Long orgId);

}
