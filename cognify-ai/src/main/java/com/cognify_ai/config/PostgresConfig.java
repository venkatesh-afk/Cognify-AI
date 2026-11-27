package com.cognify_ai.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

@Configuration
public class PostgresConfig {

    @Bean
    public JdbcTemplate postgresJdbcTemplate(
            @Value("${app.datasource.postgres.url}") String url,
            @Value("${app.datasource.postgres.username}") String username,
            @Value("${app.datasource.postgres.password}") String password) {

        DriverManagerDataSource dataSource = new DriverManagerDataSource();

        dataSource.setDriverClassName("org.postgresql.Driver");
        dataSource.setUrl(url);
        dataSource.setUsername(username);
        dataSource.setPassword(password);

        return new JdbcTemplate(dataSource);
    }

    @Bean
    public org.springframework.boot.CommandLineRunner testPostgres(
        JdbcTemplate postgresJdbcTemplate) {

    return args -> {
        String result = postgresJdbcTemplate.queryForObject(
                "SELECT version()",
                String.class
        );

        System.out.println("PostgreSQL Connected Successfully!");
        System.out.println(result);
    };
}
}