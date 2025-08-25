package com.hackathon.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JudgeDashboardDTO {

    private String teamName;
    private String ideaName;
    private String domain;
    private int ideaId;
}
