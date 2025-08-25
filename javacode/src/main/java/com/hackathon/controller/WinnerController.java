package com.hackathon.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.hackathon.service.TimeLineService;
import com.hackathon.service.WinnerService;

@Controller
public class WinnerController {

    @Autowired
    private WinnerService winnerService;

    @Autowired
    private TimeLineService timeLineService;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @GetMapping("/winners")
    public ResponseEntity<?> getWinners() {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.resultPageLocking();
            if (response != null) {
                return response;
            } else {
                return winnerService.getWinners();
            }
        }

        return winnerService.getWinners();
    }

}