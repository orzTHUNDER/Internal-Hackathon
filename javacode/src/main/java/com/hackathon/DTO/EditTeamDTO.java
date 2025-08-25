package com.hackathon.DTO;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EditTeamDTO {
    private int ideaId;
    private String teamName;
    private List<Members> members;
    private String ideaTitle;
    private String ideaDescription;
    private String domain;
    private String projectLink;

}