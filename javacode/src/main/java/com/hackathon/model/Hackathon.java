package com.hackathon.model;

import java.sql.Timestamp;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Hackathon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int hackathonId;

    private String hackathonName;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime hackathonStartTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime hackathonEndTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime ideaPageStartTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime ideaPageEndTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime panelDashboardStartTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime panelDashboardEndTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime fileSubmissionStartTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime fileSubmissionEndTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime judgeDashboardStartTime;

    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime judgeDashboardEndTime;

    public Hackathon(String hackathonName, LocalDateTime hackathonStartTime, LocalDateTime hackathonEndTime,
            LocalDateTime ideaPageStartTime, LocalDateTime ideaPageEndTime, LocalDateTime panelDashboardStartTime,
            LocalDateTime panelDashboardEndTime, LocalDateTime fileSubmissionStartTime,
            LocalDateTime fileSubmissionEndTime, LocalDateTime judgeDashboardStartTime,
            LocalDateTime judgeDashboardEndTime) {
        this.hackathonName = hackathonName;
        this.hackathonStartTime = (hackathonStartTime);
        this.hackathonEndTime = (hackathonEndTime);
        this.ideaPageStartTime = (ideaPageStartTime);
        this.ideaPageEndTime = (ideaPageEndTime);
        this.panelDashboardStartTime = (panelDashboardStartTime);
        this.panelDashboardEndTime = (panelDashboardEndTime);
        this.fileSubmissionStartTime = (fileSubmissionStartTime);
        this.fileSubmissionEndTime = (fileSubmissionEndTime);
        this.judgeDashboardStartTime = (judgeDashboardStartTime);
        this.judgeDashboardEndTime = (judgeDashboardEndTime);

    }

}
