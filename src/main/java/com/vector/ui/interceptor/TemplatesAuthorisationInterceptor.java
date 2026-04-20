package com.vector.ui.interceptor;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.util.UserContext;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class TemplatesAuthorisationInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {

        UserDTO userDetails = UserContext.getCurrentUser();

        // Implement logic to check if user has access to templates if needed
        // For now, all authenticated (dummy) users have access

        return true;
    }
}
