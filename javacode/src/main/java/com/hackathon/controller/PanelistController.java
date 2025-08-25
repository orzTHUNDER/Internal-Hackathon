package com.hackathon.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import com.hackathon.service.PanelService;
import com.hackathon.service.TimeLineService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
public class PanelistController {

    @Autowired
    private PanelService panelService;

    @Autowired
    private TimeLineService timeLineService;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @GetMapping("panel/{id}")
    public ResponseEntity<?> getIdeas(@PathVariable int id) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.panelistDashboardLocking();

            if (response != null) {
                return response;
            } else {
                return panelService.getIdeas(id);
            }
        }

        return panelService.getIdeas(id);
    }

    @PutMapping("ideas/{ideaId}/accept")
    public ResponseEntity<?> updateIdeaStatusAccept(@PathVariable int ideaId) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.panelIdeaAcceptLocking();

            if (response != null) {
                return response;
            } else {
                return panelService.updateIdeaStatusAccept(ideaId, "Accepted");
            }
        }
        return panelService.updateIdeaStatusAccept(ideaId, "Accepted");
    }

    @PutMapping("ideas/{ideaId}/reject")
    public ResponseEntity<?> updateIdeaStatusReject(@PathVariable int ideaId) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.panelIdeaRejectLocking();

            if (response != null) {
                return response;
            } else {
                return panelService.updateIdeaStatusReject(ideaId, "Rejected");
            }
        }

        return panelService.updateIdeaStatusReject(ideaId, "Rejected");
    }
}
