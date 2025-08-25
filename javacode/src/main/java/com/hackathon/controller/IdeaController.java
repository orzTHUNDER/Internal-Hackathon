package com.hackathon.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import com.hackathon.DTO.CreateIdeaDTO;
import com.hackathon.DTO.EditTeamDTO;
import com.hackathon.service.IdeaService;
import com.hackathon.service.TimeLineService;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
public class IdeaController {

    @Autowired
    private IdeaService ideaService;

    @Autowired
    private TimeLineService timeLineService;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @PostMapping("ideaSubmission")
    public ResponseEntity<?> createIdea(@RequestBody CreateIdeaDTO createIdeaDTO) {
        if (timelineEnabled) {
            ResponseEntity response = timeLineService.ideaSubmissionLocking();
            if (response != null) {
                return response;
            } else {
                return ideaService.createIdea(createIdeaDTO);
            }
        }

        return ideaService.createIdea(createIdeaDTO);
    }

    @PutMapping("ideaSubmission")
    public ResponseEntity<?> editTeam(@RequestBody EditTeamDTO team) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.ideaEditionLocking();
            if (response != null) {
                return response;
            } else {
                return ideaService.editIdea(team);
            }
        }

        return ideaService.editIdea(team);
    }

}
