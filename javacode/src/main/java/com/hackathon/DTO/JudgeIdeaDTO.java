package com.hackathon.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JudgeIdeaDTO {
    private String ideaTtile;
    private String domain;
    private String ideaDescription;
    private String fileLink;
    private String teamName;
    private String keywords;
}
