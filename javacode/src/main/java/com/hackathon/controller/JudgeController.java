package com.hackathon.controller;

import org.springframework.web.bind.annotation.RestController;

import com.hackathon.DTO.JudgeRatingDTO;
import com.hackathon.service.JudgeService;
import com.hackathon.service.TimeLineService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
public class JudgeController {

    @Autowired
    private JudgeService judgeService;

    @Autowired
    private TimeLineService timeLineService;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @GetMapping("judgeDashboard/{judgeId}")
    public ResponseEntity<?> getAllIdeas(@PathVariable int judgeId) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.judgeDashboardLocking();

            if (response != null) {
                return response;
            } else {
                return judgeService.getAllIdeas(judgeId);
            }
        }

        return judgeService.getAllIdeas(judgeId);
    }

    @GetMapping("judgeIdea/{ideaId}")
    public ResponseEntity<?> getIdeaById(@PathVariable int ideaId) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.judgeGettingIdeaLocking();

            if (response != null) {
                return response;
            } else {
                return judgeService.getIdeaById(ideaId);
            }
        }
        return judgeService.getIdeaById(ideaId);
    }

    @PutMapping("judge/updateRatings")
    public ResponseEntity<?> updateRatings(@RequestBody JudgeRatingDTO judgeRatingDTO) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.judgeUpdatingRatings();

            if (response != null) {
                return response;
            } else {
                return judgeService.updateRatings(judgeRatingDTO);
            }
        }

        return judgeService.updateRatings(judgeRatingDTO);

    }

}
