package com.hackathon.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PanelDashboard {

    private String teamName;
    private String ideaName;
    private String domain;
    private String ideaDescription;
    private int ideaId;
    private String keywords;
}
