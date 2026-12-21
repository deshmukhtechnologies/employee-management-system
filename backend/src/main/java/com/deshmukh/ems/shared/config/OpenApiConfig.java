package com.deshmukh.ems.shared.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    OpenAPI emsOpenApi() {
        return new OpenAPI().info(new Info()
                .title("DT-P001 Employee Management System API")
                .description("Versioned REST API for DESHMUKH TECHNOLOGIES LLP")
                .version("v1"));
    }
}
