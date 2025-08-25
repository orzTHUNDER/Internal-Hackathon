package com.hackathon.service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.hackathon.DTO.JudgeDashboardDTO;
import com.hackathon.DTO.JudgeIdeaDTO;
import com.hackathon.DTO.JudgeRatingDTO;
import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.Rating;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.RatingRepo;
import com.hackathon.repository.UserRepo;

@Service
public class JudgeService {

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private RatingRepo ratingRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private HackathonRepo hackathonRepo;

    @Autowired
    private EmailService emailService;

    // FOR JUDGE DASHBOARD
    public ResponseEntity<?> getAllIdeas(int judgeId) {

        if (!(userRepo.existsById(judgeId))) {
            return ResponseEntity.badRequest().body("User is not a judge");
        }
        if (!(userRepo.findById(judgeId).get().getRole().equals("Judge"))) {
            return ResponseEntity.badRequest().body("User is not a judge");
        }
        List<Idea> allAcceptedIdeas = ideaRepo.findByStatus("Accepted");

        System.out.println(allAcceptedIdeas);

        List<Integer> ratedIdeaIds = ratingRepo.findByJudgeId(judgeId).stream()
                .map(Rating::getIdeaId)
                .collect(Collectors.toList());

        System.out.println(ratedIdeaIds);

        // Remove all rated ideas from the list of all ideas
        allAcceptedIdeas = allAcceptedIdeas.stream()
                .filter(idea -> !ratedIdeaIds.contains(idea.getIdeaId()))
                .collect(Collectors.toList());
        System.out.println(allAcceptedIdeas);

        List<JudgeDashboardDTO> judgeDashboardDTOs = new ArrayList<>();
        for (Idea idea : allAcceptedIdeas) {
            JudgeDashboardDTO judgeDashboardDTO = new JudgeDashboardDTO();
            judgeDashboardDTO.setTeamName(idea.getTeam().getTeamName());
            judgeDashboardDTO.setIdeaName(idea.getIdeaTitle());
            judgeDashboardDTO.setDomain(idea.getDomain());
            judgeDashboardDTO.setIdeaId(idea.getIdeaId());
            judgeDashboardDTOs.add(judgeDashboardDTO);
        }
        return ResponseEntity.ok(judgeDashboardDTOs);
    }

    public ResponseEntity<?> getIdeaById(int id) {

        Idea i = ideaRepo.findByIdeaId(id);
        JudgeIdeaDTO judgeIdeaDTO = new JudgeIdeaDTO();
        judgeIdeaDTO.setIdeaTtile(i.getIdeaTitle());
        judgeIdeaDTO.setDomain(i.getDomain());
        judgeIdeaDTO.setIdeaDescription(i.getIdeaDescription());
        judgeIdeaDTO.setFileLink(i.getProjectLink());
        judgeIdeaDTO.setTeamName(i.getTeam().getTeamName());
        judgeIdeaDTO.setKeywords(i.getKeywords());
        return ResponseEntity.ok(judgeIdeaDTO);
    }

    public ResponseEntity<?> updateRatings(JudgeRatingDTO judgeRatingDTO) {

        if (!(userRepo.existsById(judgeRatingDTO.getJudgeId()))) {
            return ResponseEntity.badRequest().body("User is not a judge");
        }
        if (!(userRepo.findById(judgeRatingDTO.getJudgeId()).get().getRole().equals("Judge"))) {
            return ResponseEntity.badRequest().body("User is not a judge");
        }
        Rating rating = new Rating();
        rating.setIdeaId(judgeRatingDTO.getIdeaId());
        rating.setJudgeId(judgeRatingDTO.getJudgeId());
        // rating.setRating(judgeRatingDTO.getWeightedScore());

        rating.setRating(judgeRatingDTO.getScores());

        Idea i = ideaRepo.findByIdeaId(judgeRatingDTO.getIdeaId());
        i.setRatings(i.getRatings() + judgeRatingDTO.getScores().get("weightedScore"));
        ratingRepo.saveAndFlush(rating);
        ideaRepo.saveAndFlush(i);
        return ResponseEntity.ok("Idea Rated Succesfully");
    }

}
