package com.hackathon.DTO;

import java.util.HashMap;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JudgeRatingDTO {
    private int judgeId;
    private int ideaId;
    private Map<String, Double> scores;
}
