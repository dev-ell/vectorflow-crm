package com.vector.ui.commons.util.workflow;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;
import java.util.Base64;

import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;

import lombok.experimental.UtilityClass;
import lombok.extern.slf4j.Slf4j;

/**
 * 
 * @author Paras Jain
 *
 */
@Slf4j
@UtilityClass
public class EncryptDecryptUtil {

    private static SecretKeySpec secretKey;

    private static byte[] key;

    private static final String SECRET = "BOTIFYSECRETKEY";

    public static void setKey() {
        MessageDigest sha = null;
        try {
            key = SECRET.getBytes(StandardCharsets.UTF_8);
            sha = MessageDigest.getInstance("SHA-1");
            key = sha.digest(key);
            key = Arrays.copyOf(key, 16);
            secretKey = new SecretKeySpec(key, "AES");
        } catch (NoSuchAlgorithmException e) {
            log.error("Error while setting  data Error Msg {}", e.getLocalizedMessage());
        }
    }

    public static String encrypt(String data) {
        try {
            setKey();
            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);
            return Base64.getEncoder().encodeToString(cipher.doFinal(data.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            log.error("Error while encrypting data Error Msg {}", e.getLocalizedMessage());
        }
        return null;
    }

    public static String decrypt(String data) {
        try {
            setKey();
            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5PADDING");
            cipher.init(Cipher.DECRYPT_MODE, secretKey);
            return new String(cipher.doFinal(Base64.getDecoder().decode(data)));
        } catch (Exception e) {
            log.error("Error while decrypting data Error Msg {}", e.getLocalizedMessage());
        }
        return null;
    }
}