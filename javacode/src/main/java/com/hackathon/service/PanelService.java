package com.hackathon.service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.hackathon.DTO.PanelDashboard;
import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.Team;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.UserRepo;

@Service
public class PanelService {

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private EmailService emailService;

    @Autowired
    private HackathonRepo hackathonRepo;

    public ResponseEntity<?> getIdeas(int panelistId) {
        if (!userRepo.existsById(panelistId)) {
            return ResponseEntity.badRequest().body("User is not a panelist");
        }
        User u = userRepo.findById(panelistId).get();
        if (!(u.getRole().equals("Panelist"))) {
            return ResponseEntity.badRequest().body("User is not a panelist");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("panelName", userRepo.findById(panelistId).get().getFullName());
        List<Idea> ideas = ideaRepo.findByPanelistIdAndStatus(panelistId, "Submitted");
        // if (ideas.size() == 0) {
        // response.put("message", "No ideas found for this panelist");
        // return ResponseEntity.ok(response);
        // }

        List<PanelDashboard> panelDashboards = new ArrayList<>();
        for (Idea idea : ideas) {
            Team t = idea.getTeam();
            PanelDashboard panelDashboard = new PanelDashboard();
            panelDashboard.setTeamName(t.getTeamName());
            panelDashboard.setIdeaName(idea.getIdeaTitle());
            panelDashboard.setDomain(idea.getDomain());
            panelDashboard.setIdeaDescription(idea.getIdeaDescription());
            panelDashboard.setIdeaId(idea.getIdeaId());
            panelDashboard.setKeywords(idea.getKeywords());

            panelDashboards.add(panelDashboard);

        }

        response.put("idea", panelDashboards);
        return ResponseEntity.ok(response);

    }

    public ResponseEntity<?> updateIdeaStatusAccept(int ideaId, String status) {

        Idea i = ideaRepo.findByIdeaId(ideaId);
        i.setStatus(status);
        ideaRepo.save(i);

        Team t = i.getTeam();
        for (User u : t.getMembers()) {
            // emailService.sendIdeaAcceptedEmail(u.getEmail(), u.getFullName(),
            // t.getTeamName(), i.getIdeaTitle());
        }

        return ResponseEntity.ok("Idea is : " + status);
    }

    public ResponseEntity<?> updateIdeaStatusReject(int ideaId, String status) {

        Idea i = ideaRepo.findByIdeaId(ideaId);
        i.setStatus(status);
        ideaRepo.save(i);

        Team t = i.getTeam();
        for (User u : t.getMembers()) {
            // emailService.sendIdeaRejectedEmail(u.getEmail(), u.getFullName(),
            // t.getTeamName(), i.getIdeaTitle());
        }

        return ResponseEntity.ok("Idea is : " + status);
    }

}
