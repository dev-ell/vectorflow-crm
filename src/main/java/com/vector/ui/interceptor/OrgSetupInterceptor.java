package com.vector.ui.interceptor;

import java.util.Objects;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.util.UserContext;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class OrgSetupInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {

        UserDTO userDetails = UserContext.getCurrentUser();

        if (Objects.isNull(userDetails.getOrganizationDetails()) || Objects.isNull(userDetails.getOrganizationDetails().getId())) {
            if (!request.getRequestURI().contains("/org/setup")) {
                response.sendRedirect("/org/setup");
                return false;
            }
        }
        return true;
    }
}
