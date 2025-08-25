package com.hackathon.service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.Team;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.RatingRepo;
import com.hackathon.repository.UserRepo;

@Service
@ConditionalOnProperty(name = "app.timeline.enabled", havingValue = "true", matchIfMissing = false)
public class SchedulingService {

    @Autowired
    private HackathonRepo hackathonRepo;

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private EmailService emailService;

    @Autowired
    private RatingRepo ratingRepo;

    @Scheduled(fixedRate = 60000)
    public void sendFileSubmissionStartEmail() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
            return;
        }
        System.out.println("Checking for file Submission start email");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime fileSubmissionStartTime = hackathon.getFileSubmissionStartTime().truncatedTo(ChronoUnit.MINUTES);
        System.out.println("now: " + now);
        System.out.println("File Submission start time: " + fileSubmissionStartTime);
        System.out.println("-------------------------------------------");
        if (now.isEqual(fileSubmissionStartTime)) {
            List<Idea> AcceptedIdeas = ideaRepo.findAllByStatus("Accepted");
            for (Idea AcceptedIdea : AcceptedIdeas) {
                Team t = AcceptedIdea.getTeam();
                for (User u : t.getMembers()) {
                    // emailService.sendFileSubmissionStartedEmail(u.getFullName(), u.getEmail(),
                    // u.getTeam().getTeamName());
                }
            }
        }
    }

    // ASSIGNING IDEAS LOGIC
    private static int assignPanelist(int ideaId, int numPanelists, int totalIdeas) {
        if (numPanelists == 0) {
            // No panelists, all ideas are unassigned (0)
            return 0;
        } else {
            return (ideaId - 1) % numPanelists + 1;
        }
    }

    @Scheduled(fixedRate = 60000)
    public void sendPanelDashboardStartEmail() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
            return;
        }
        System.out.println("Checking for panel dashboard start email");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime panelStartTime = hackathon.getPanelDashboardStartTime().truncatedTo(ChronoUnit.MINUTES);
        System.out.println("now: " + now);
        System.out.println("panel start time: " + panelStartTime);
        System.out.println("------------------------------------");
        if (now.isEqual(panelStartTime)) {
            List<User> panelists = userRepo.findByRoleAndStatus("Panelist", "Accepted");
            System.out.println(panelists);
            for (User u : panelists) {
                System.out.println(u.getEmail() + " " + u.getFullName());
                // emailService.sendPanelDashboardStartEmail(u.getEmail(), u.getFullName());
            }
        }
    }

    @Scheduled(fixedRate = 60000)
    public void AssignIdeasToPanel() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
            return;
        }
        System.out.println("Waiting for  assignment of ideas to panels...");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime IdeaSubmissionEndTime = hackathon.getIdeaPageEndTime().truncatedTo(ChronoUnit.MINUTES)
                .plusMinutes(1);
        System.out.println("now: " + now);
        System.out.println("Idea Submission EndTime: " + IdeaSubmissionEndTime);
        System.out.println("----------------------------------");
        if (now.isEqual(IdeaSubmissionEndTime)) {
            int numPanelists = userRepo.countByRoleAndStatus("Panelist", "Accepted");

            // int totalIdeas = (int) ideaRepo.count();

            int totalIdeas = (int) ideaRepo.countByStatus("Submitted");

            System.out.println("Number of ideas: " + totalIdeas);

            List<Idea> ideas = ideaRepo.findByStatus("Submitted");
            if (ideas.size() > 0) {
                ideas.forEach(idea1 -> {
                    System.out.println(idea1.getIdeaId());
                });
            }

            System.out.println("Number of panelists: " + numPanelists);

            List<User> panelists = userRepo.findByRoleAndStatusOrderByUserIdAsc("Panelist", "Accepted");
            if (panelists.size() > 0) {
                panelists.forEach(panelist -> {
                    System.out.println(panelist.getUserId());
                });
            }

            // for (User panelist : panelists) {
            // System.out.println(panelist.getUserId());
            // }

            for (Idea idea1 : ideas) {

                // idea1.setPanelistId(assignPanelist(idea1.getIdeaId(), numPanelists,
                // totalIdeas));

                if (panelists.size() == 0) {
                    idea1.setPanelistId(0);
                } else {
                    int id = assignPanelist(idea1.getIdeaId(), numPanelists, totalIdeas);
                    System.out.println("assign ideas id: " + id);
                    System.out.println("panelists id: " + panelists.get(id - 1).getUserId());
                    idea1.setPanelistId(panelists.get(id - 1).getUserId());
                }
                ideaRepo.saveAndFlush(idea1);
            }
        }

    }

    @Scheduled(fixedRate = 60000)
    public void sendJudgeDashboardStartEmail() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
            return;
        }
        System.out.println("Checking for Judge dashboard start email");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime judgeStartTime = hackathon.getJudgeDashboardStartTime().truncatedTo(ChronoUnit.MINUTES);
        System.out.println("now: " + now);
        System.out.println("Judge start time: " + judgeStartTime);
        System.out.println("-------------------------------------");
        if (now.isEqual(judgeStartTime)) {
            List<User> judges = userRepo.findByRoleAndStatus("Judge", "Accepted");
            System.out.println(judges);
            for (User u : judges) {
                System.out.println(u.getEmail() + " " + u.getFullName());
                // emailService.sendJudgeDashboardStartEmail(u.getEmail(), u.getFullName());
            }
        }
    }

    // AUTO-REJECTION IF PANEL FAILS TO REVIEW
    @Scheduled(fixedRate = 60000)
    public void sendPanlRejectionMail() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
            return;
        }
        System.out.println("Checking for panel Rejection email to be sent to users");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime panelEndTime = hackathon.getPanelDashboardEndTime().truncatedTo(ChronoUnit.MINUTES);
        System.out.println("now: " + now);
        System.out.println("panel End time: " + panelEndTime);
        System.out.println("------------------------------------");
        if (now.isEqual(panelEndTime)) {
            List<Idea> SubmittedIdeas = ideaRepo.findAllByStatus("Submitted");
            for (Idea SubmittedIdea : SubmittedIdeas) {
                SubmittedIdea.setStatus("Rejected");
                ideaRepo.saveAndFlush(SubmittedIdea);
                Team t = SubmittedIdea.getTeam();
                for (User u : t.getMembers()) {
                    // emailService.sendIdeaRejectedEmail(u.getEmail(), u.getFullName(),
                    // t.getTeamName(),
                    // SubmittedIdea.getIdeaTitle());
                }
            }
        }
    }

    @Scheduled(fixedRate = 60000)
    public void findingTop3Ideas() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
            return;
        }
        System.out.println("Checking for Finding top 3 Ideas");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime judgeDashboardEndTime = hackathon.getJudgeDashboardEndTime().truncatedTo(ChronoUnit.MINUTES);
        System.out.println("now: " + now);
        System.out.println("Judge Dashbaord End time: " + judgeDashboardEndTime);
        System.out.println("_---------------------------------------");
        if (now.isEqual(judgeDashboardEndTime)) {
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
    }

}
