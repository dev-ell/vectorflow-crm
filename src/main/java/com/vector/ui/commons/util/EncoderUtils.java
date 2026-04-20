package com.vector.ui.commons.util;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;

import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;

import org.apache.commons.lang3.RandomStringUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Component;

// @Component
public class EncoderUtils {

    private static final String DEFAULT_ENCR_KEY = "meribhainskodandakyunmaaraterilagadoonga";
    private static final String DEFAULT_ENCODE_DECODE_KEY = "timeseaanapagega";
    private static final String ENCODING_ALGO = "AES";

    public static String encypt(String str) throws Exception {
        return encypt(DEFAULT_ENCR_KEY, str);
    }

    public static String encypt(String key, String str) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-512");
        md.update(key.getBytes());
        byte[] bytes = md.digest(str.getBytes());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < bytes.length; i++) {
            sb.append(Integer.toString((bytes[i] & 0xff) + 0x100, 16).substring(1));
        }
        return sb.toString();
    }

    public static String encode(String str) throws Exception {
        if (!StringUtils.isEmpty(str)) {
            return encode(DEFAULT_ENCODE_DECODE_KEY, str);
        }
        return str;
    }

    public static String encode(String key, String str) throws Exception {
        if (!StringUtils.isEmpty(str) && !StringUtils.isEmpty(key)) {
            SecretKeySpec keySpec = new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), ENCODING_ALGO);
            Cipher cipher = Cipher.getInstance(ENCODING_ALGO);
            cipher.init(Cipher.ENCRYPT_MODE, keySpec);
            byte[] encrypted = cipher.doFinal(str.getBytes(StandardCharsets.UTF_8));
            byte[] base64encodedTokenArr = Base64.getEncoder().encode(encrypted);
            return new String(base64encodedTokenArr, StandardCharsets.UTF_8);
        }
        return str;

    }

    public static String decode(String str) throws Exception {
        if (!StringUtils.isEmpty(str)) {
            return decode(DEFAULT_ENCODE_DECODE_KEY, str);
        }
        return str;
    }

    public static String decode(String key, String str) throws Exception {
        if (!StringUtils.isEmpty(str) && !StringUtils.isEmpty(key)) {
            SecretKeySpec skeyspec = new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), ENCODING_ALGO);
            Cipher cipher = Cipher.getInstance(ENCODING_ALGO);
            cipher.init(Cipher.DECRYPT_MODE, skeyspec);
            byte[] base64decodedTokenArr = Base64.getDecoder().decode(str.getBytes(StandardCharsets.UTF_8));
            byte[] decrypted = cipher.doFinal(base64decodedTokenArr);
            return new String(decrypted, StandardCharsets.UTF_8);
        }
        return str;

    }

    public static String randomStr(int len) {
        return RandomStringUtils.secure().nextAlphanumeric(len);
    }
}
