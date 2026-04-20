package com.vector.ui.interceptor;

import java.util.Arrays;
import java.util.Objects;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.util.UserContext;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class UserInfoInterceptor implements HandlerInterceptor {

    @Override
    public void postHandle(HttpServletRequest request, HttpServletResponse response, Object handler,
            ModelAndView modelAndView)
            throws Exception {

        if (Objects.isNull(modelAndView)) {
            return;
        }

        UserDTO userDetails = UserContext.getCurrentUser();

        log.info("UserInfoInterceptor::userDetails: {}", userDetails);

        modelAndView.addObject("userDetails", userDetails);
        modelAndView.addObject("orgDetails", Arrays.asList(userDetails.getOrganizationDetails()));
        modelAndView.addObject("org", userDetails.getOrganizationDetails());
    }
}
