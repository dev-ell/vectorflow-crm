package com.vector.ui.conf;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.support.PropertiesLoaderUtils;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Properties;

@Configuration
public class DotEnvConfig {

    @PostConstruct
    public void loadDotEnv() {
        String path = ".env";
        if (Files.exists(Paths.get(path))) {
            try {
                Files.lines(Paths.get(path))
                    .filter(line -> line.contains("=") && !line.startsWith("#"))
                    .forEach(line -> {
                        String[] parts = line.split("=", 2);
                        String key = parts[0].trim();
                        String value = parts[1].trim();
                        // Map ENV_VAR to spring.property.format if needed, 
                        // but Spring handles VECTOR_SERVER_BASE_URL for vector.server-base-url automatically.
                        // However, for explicit setting:
                        System.setProperty(key.toLowerCase().replace("_", "."), value);
                        System.setProperty(key, value);
                    });
            } catch (IOException e) {
                System.err.println("Could not load .env file: " + e.getMessage());
            }
        }
    }
}
