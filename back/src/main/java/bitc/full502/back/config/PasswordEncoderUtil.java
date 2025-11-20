package bitc.full502.back.config;

import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Component
public class PasswordEncoderUtil {

  // 평문 비밀번호를 SHA-512 로 해시해서 16진수 문자열로 변환
  public String encode(String rawPassword) {
    try {
      MessageDigest md = MessageDigest.getInstance("SHA-512");
      byte[] digest = md.digest(rawPassword.getBytes(StandardCharsets.UTF_8));

      StringBuilder sb = new StringBuilder();
      for (byte b : digest) {
        sb.append(String.format("%02x", b));
      }
      return sb.toString();

    } catch (NoSuchAlgorithmException e) {
      throw new RuntimeException("SHA-512 is not supported", e);
    }
  }

  public boolean matches(String rawPassword, String encodedPassword) {
    return encode(rawPassword).equals(encodedPassword);
  }
}
