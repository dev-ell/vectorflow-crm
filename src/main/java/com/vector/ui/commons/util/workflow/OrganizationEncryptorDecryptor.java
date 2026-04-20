package com.vector.ui.commons.util.workflow;

import java.util.Base64;

import org.springframework.util.StringUtils;

import lombok.experimental.UtilityClass;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@UtilityClass
public class OrganizationEncryptorDecryptor {

    public static Long decryptOrganisationId(String organisationId) {
        log.info("Decrypting Organisation id : {}", organisationId);
        if (StringUtils.hasText(organisationId)) {
            organisationId = new String(Base64.getUrlDecoder().decode(organisationId));
            return EncryptDecryptUtil.decrypt(organisationId) != null
                    ? Long.parseLong(EncryptDecryptUtil.decrypt(organisationId))
                    : null;
        } else {
            return null;
        }
    }

    public static String encryptOrganisationId(String organisationId) {
        log.info("Encrypting organisation id : {}", organisationId);
        if (StringUtils.hasText(organisationId)) {
            organisationId = organisationId != null ? EncryptDecryptUtil.encrypt(organisationId) : null;
            return organisationId != null ? Base64.getUrlEncoder().encodeToString(organisationId.getBytes()).toString()
                    : null;
        } else {
            return null;
        }

    }
}