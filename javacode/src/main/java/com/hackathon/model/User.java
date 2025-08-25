package com.hackathon.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;

    @NotEmpty(message = "Full name must not be empty")
    @Size(max = 100, message = "Full name must be less than 100 characters")
    private String fullName;

    @NotEmpty(message = "Email must not be empty")
    @Email(message = "Email should be valid")
    private String email;

    // @NotEmpty(message = "Password must not be empty")
    @Size(min = 6, message = "Password must be at least 6 characters long")
    @Pattern(regexp = "(?=.*[A-Z])(?=.*[!@#$&*()\\\\-_+={}\\\\[\\\\]\\\\\\\\:;\\\"'<>,.?/]).{6,}", message = "Password must be at least 6 characters long, containing one uppercase letter and one special character")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    @ManyToOne
    @JoinColumn(name = "team_id")
    @JsonBackReference
    private Team team;

    @NotEmpty(message = "Role must not be empty")
    @Pattern(regexp = "^(Participant|Panelist|Judge|Admin)$", message = "Role must be either Participant, Panelist, or Judge")
    private String role;

    private String experience;

    private String domain;

    private String status = "Accepted";

    private String otp;

    private String incedoID;

    public Integer getTeamId() {
        return team != null ? team.getTeamId() : null;
    }

    public User(String email, String fullName) {
        this.email = email;
        this.fullName = fullName;
    }

    @Override
    public String toString() {
        return "User{" +
                "userId=" + userId +
                ", fullName='" + fullName + '\'' +
                ", email='" + email + '\'' +
                ", password='" + password + '\'' +
                ", role='" + role + '\'' +
                '}';
    }

}
