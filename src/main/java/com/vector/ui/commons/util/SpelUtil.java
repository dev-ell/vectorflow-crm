package com.vector.ui.commons.util;

// @Component("spelUtil")
public class SpelUtil {
    public String orgPermission(Long orgId, String action) {
        return String.format(action, orgId);
    }
}