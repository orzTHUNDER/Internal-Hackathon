package com.hackathon.DTO;

import java.util.List;

import com.hackathon.model.Team;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateIdeaDTO {

    // private CreateTeamDTO team;
    private String teamName;
    private int leaderId;
    List<Members> members;
    private String ideaTitle;
    private String ideaDescription;
    private String domain;

}
