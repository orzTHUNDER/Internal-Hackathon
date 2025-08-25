package com.hackathon.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Idea {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int ideaId;
    @OneToOne
    @JoinColumn(name = "team_id")
    private Team team;
    private int panelistId;
    private String ideaTitle;
    @Column(length = 1000)
    private String ideaDescription;
    private String status;
    private String domain;
    @Lob
    private byte[] file;
    private String projectLink;
    // private LocalDateTime submissionTime;
    // private LocalDateTime implementationTime;
    private double ratings;

    private String keywords;

}
