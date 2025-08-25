package com.hackathon.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.hackathon.DTO.WinnersDTO;
import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.RatingRepo;

@Service
public class WinnerService {

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private RatingRepo ratingRepo;

    @Autowired
    private HackathonRepo hackathonRepo;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    public ResponseEntity<?> getWinners() {

        if (timelineEnabled == false) {
            List<Idea> ideas = ideaRepo.findByStatus("Accepted");
            // if (ideas.isEmpty()) {
            // return ResponseEntity.badRequest().body("No ideas found");
            // }

            for (Idea idea : ideas) {
                int totalJudgeRated = ratingRepo.countByIdeaId(idea.getIdeaId());
                System.out.println("Total judge rated for IDEA-ID: " + idea.getIdeaId() + "     " + totalJudgeRated);
                idea.setRatings(idea.getRatings() / totalJudgeRated);
                ideaRepo.saveAndFlush(idea);
            }
        }

        List<Idea> top3Ideas = ideaRepo.findTop3ByOrderByRatingsDesc();
        List<WinnersDTO> winnersDTOs = new ArrayList<>();
        for (Idea idea : top3Ideas) {
            System.out.println("WINNERS");
            WinnersDTO winnersDTO = new WinnersDTO(idea.getTeam().getTeamName(), idea.getIdeaTitle());
            winnersDTOs.add(winnersDTO);
        }
        Map<String, Object> response = new HashMap<>();
        response.put("results", winnersDTOs);
        return ResponseEntity.ok(response);
    }

}
