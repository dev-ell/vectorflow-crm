package com.vector.ui.controller;

import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.Arrays;
import java.util.HashMap;

import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ModelAttribute;

import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.util.Constants;
import com.vector.ui.util.UserContext;

import jakarta.servlet.http.HttpServletRequest;

public abstract class BaseController {

    protected UserDTO getUserDetails() {
        return UserContext.getCurrentUser();
    }

    @ModelAttribute
    public void addAttribute(HttpServletRequest request, Model model) {
        UserDTO user = getUserDetails();
        HashMap<String, Object> urlMappings = new HashMap<>();

        Class<?> mappingsClass = Mappings.class;
        Field[] fields = mappingsClass.getDeclaredFields();

        for (Field field : fields) {
            if (Modifier.isStatic(field.getModifiers())) {
                try {
                    Object value = field.get(null);
                    urlMappings.put(field.getName(), value);
                } catch (IllegalAccessException e) {
                    e.printStackTrace();
                }
            }
        }

        model.addAttribute("urlMappings", urlMappings);
        model.addAttribute(Constants.ROLE_TYPE, "ADMIN");
        model.addAttribute("userDetails", user);
        model.addAttribute("orgDetails", Arrays.asList(user.getOrganizationDetails()));
        model.addAttribute("org", user.getOrganizationDetails());
    }
}
