package com.hackathon.service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Locale;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.UserRepo;

@Service
public class TimeLineService {

    @Autowired
    HackathonRepo hackathonRepo;

    @Autowired
    IdeaRepo ideaRepo;

    @Autowired
    UserRepo userRepo;

    public ResponseEntity<?> signUpLocking() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now();

        if (now.isBefore(hackathon.getHackathonStartTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getHackathonStartTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getHackathonStartTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getHackathonStartTime()) % 60;
            return new ResponseEntity<>(
                    "This page will be available in " + hours + " hours, " + minutes + " minutes, and "
                            + seconds
                            + " seconds. Start time: " + hackathon.getHackathonStartTime().format(formatter)
                            + " IST.",
                    HttpStatus.FORBIDDEN);
            // return new ResponseEntity<>("Hackathon is not started yet!",
            // HttpStatus.FORBIDDEN);
        }

        LocalDateTime ideaSubmissionEndTime = hackathon.getIdeaPageEndTime(); // get this from your application's
                                                                              // configuration

        if (LocalDateTime.now().isAfter(ideaSubmissionEndTime)) {
            return new ResponseEntity<>("Signup is currently closed as the idea submission phase has ended.",
                    HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> applyLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now();

        if (now.isBefore(hackathon.getHackathonStartTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getHackathonStartTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getHackathonStartTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getHackathonStartTime()) % 60;
            return new ResponseEntity<>(
                    "This page will be available in " + hours + " hours, " + minutes + " minutes, and "
                            + seconds
                            + " seconds. Start time: " + hackathon.getHackathonStartTime().format(formatter)
                            + " IST.",
                    HttpStatus.FORBIDDEN);
            // return new ResponseEntity<>("Hackathon is not started yet!",
            // HttpStatus.FORBIDDEN);
        }

        if (LocalDateTime.now().isAfter(hackathon.getIdeaPageEndTime())) {
            return new ResponseEntity<>("Idea submission phase has ended! No more applications are accepted.",
                    HttpStatus.FORBIDDEN);
        }

        return null;
    }

    public ResponseEntity<?> userCheckLocking(int userId) {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        // LOCKING THE PAGES

        // if (now.isBefore(hackathon.getHackathonStartTime())) {
        // return new ResponseEntity<>("The hackathon has not started yet.",
        // HttpStatus.FORBIDDEN);
        // }

        // if (now.isAfter(hackathon.getHackathonEndTime())) {
        // return new ResponseEntity<>("The hackathon has ended.",
        // HttpStatus.FORBIDDEN);
        // }

        if (now.isBefore(hackathon.getIdeaPageStartTime())) {
            // DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd
            // HH:mm:ss");
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getIdeaPageStartTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getIdeaPageStartTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getIdeaPageStartTime()) % 60;

            return new ResponseEntity<>(
                    "The idea submission page starts in " + hours + " hours, " + minutes + " minutes, and " + seconds
                            + " seconds. Start time: " + hackathon.getIdeaPageStartTime().format(formatter) + " IST.",
                    HttpStatus.FORBIDDEN);
        }

        if (now.isAfter(hackathon.getIdeaPageEndTime()) && now.isBefore(hackathon.getFileSubmissionStartTime())) {

            User u = userRepo.findById(userId).get();

            Idea i = ideaRepo.findByIdeaId(u.getTeam().getTeamId());
            // return new ResponseEntity<>(
            // "The idea submission page is now closed. If you have submitted an idea, it is
            // currently under review by the panelists. You will receive an email following
            // the review. If your idea is accepted, you will be able to submit files.",
            // HttpStatus.FORBIDDEN);
            if (u.getTeam() == null || i.getStatus().equals("Submitted")) {
                System.out.println("NO TEAM!!");
                return new ResponseEntity<>("The idea submission page is now closed.", HttpStatus.FORBIDDEN);
            }
            // SHOULD HANDLE CASE WHERE IDEA IS REJECTED
            else {

                if (i.getStatus().equals("Rejected")) {
                    System.out.println("NO TEAM!!");
                    return new ResponseEntity<>(
                            "Thank you for participating, but unfortunately, your idea has been rejected.",
                            HttpStatus.FORBIDDEN);
                }

                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
                long hours = ChronoUnit.HOURS.between(now, hackathon.getFileSubmissionStartTime());
                long minutes = ChronoUnit.MINUTES.between(now, hackathon.getFileSubmissionStartTime()) % 60;
                long seconds = ChronoUnit.SECONDS.between(now, hackathon.getFileSubmissionStartTime()) % 60;
                return new ResponseEntity<>(
                        "The File submission page starts in " + hours + " hours, " + minutes + " minutes, and "
                                + seconds
                                + " seconds. Start time: " + hackathon.getFileSubmissionStartTime().format(formatter)
                                + " IST.",
                        HttpStatus.FORBIDDEN);
            }

        }

        if (now.isAfter(hackathon.getFileSubmissionEndTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            String formattedTime = hackathon.getHackathonEndTime().format(formatter);
            return new ResponseEntity<>(
                    "The Idea submission page is now closed. The top 3 ideas will be published at "
                            + formattedTime + " IST.",
                    HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> ideaSubmissionLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        // CHECK FOR EDGE CASE IF DEADLINE IS 12:00 and user posts a request at >>>
        // 12:00:01

        Duration gracePeriod = Duration.ofSeconds(30);
        LocalDateTime IdeaSubmissionWithGracePeriod = hackathon.getIdeaPageEndTime();

        if (now.isAfter(IdeaSubmissionWithGracePeriod)) {
            return new ResponseEntity<>("Idea submission deadline has passed", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> ideaEditionLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        // CHECK FOR EDGE CASE IF DEADLINE IS 12:00 and user posts a request at >>>
        // 12:00:01

        Duration gracePeriod = Duration.ofSeconds(30);
        LocalDateTime IdeaSubmissionWithGracePeriod = hackathon.getIdeaPageEndTime();
        LocalDateTime fileSubmissionStartTime = hackathon.getFileSubmissionStartTime();
        LocalDateTime fileSubmissionEndTime = hackathon.getFileSubmissionEndTime();

        if (now.isAfter(IdeaSubmissionWithGracePeriod)
                && !(now.isAfter(fileSubmissionStartTime) && now.isBefore(fileSubmissionEndTime))) {

            return new ResponseEntity<>("Idea submission deadline has passed",
                    HttpStatus.FORBIDDEN);
        }

        if (now.isAfter(fileSubmissionEndTime)) {
            return new ResponseEntity<>("Idea submission deadline has passed",
                    HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> panelistDashboardLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        if (now.isBefore(hackathon.getPanelDashboardStartTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getPanelDashboardStartTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getPanelDashboardStartTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getPanelDashboardStartTime()) % 60;
            return new ResponseEntity<>(
                    "This page will be available in " + hours + " hours, " + minutes + " minutes, and "
                            + seconds
                            + " seconds. Start time: " + hackathon.getPanelDashboardStartTime().format(formatter)
                            + " IST.",
                    HttpStatus.FORBIDDEN);
        }

        if (now.isAfter(hackathon.getPanelDashboardEndTime())) {
            return new ResponseEntity<>("Idea Reviewing time is over.", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> panelIdeaAcceptLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        Duration gracePeriod = Duration.ofSeconds(30);
        LocalDateTime panelReviewWithGracePeriod = hackathon.getPanelDashboardEndTime();

        if (now.isAfter(panelReviewWithGracePeriod)) {
            return new ResponseEntity<>("Idea Reviewing has ended", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> panelIdeaRejectLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        Duration gracePeriod = Duration.ofSeconds(30);
        LocalDateTime panelReviewWithGracePeriod = hackathon.getPanelDashboardEndTime();

        if (now.isAfter(panelReviewWithGracePeriod)) {
            return new ResponseEntity<>("Idea Reviewing has ended", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> judgeDashboardLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        if (now.isBefore(hackathon.getJudgeDashboardStartTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getJudgeDashboardStartTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getJudgeDashboardStartTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getJudgeDashboardStartTime()) % 60;
            return new ResponseEntity<>(
                    "This page will be available in " + hours + " hours, " + minutes + " minutes, and "
                            + seconds
                            + " seconds. Start time: " + hackathon.getJudgeDashboardStartTime().format(formatter)
                            + " IST.",
                    HttpStatus.FORBIDDEN);
        }

        if (now.isAfter(hackathon.getJudgeDashboardEndTime())) {
            return new ResponseEntity<>("Idea Rating time is over.", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> judgeGettingIdeaLocking() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        if (now.isBefore(hackathon.getJudgeDashboardStartTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getJudgeDashboardStartTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getJudgeDashboardStartTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getJudgeDashboardStartTime()) % 60;
            return new ResponseEntity<>(
                    "This page will be available in " + hours + " hours, " + minutes + " minutes, and "
                            + seconds
                            + " seconds. Start time: " + hackathon.getJudgeDashboardStartTime().format(formatter)
                            + " IST.",
                    HttpStatus.FORBIDDEN);
        }
        if (now.isAfter(hackathon.getJudgeDashboardEndTime())) {
            return new ResponseEntity<>("Idea Rating has been finished.", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> judgeUpdatingRatings() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            return new ResponseEntity<>("Hackathon is not started yet!", HttpStatus.FORBIDDEN);
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        LocalDateTime now = LocalDateTime.now();

        System.out.println("now: " + now);

        Duration gracePeriod = Duration.ofSeconds(30);
        LocalDateTime judgeRatingWithGracePeriod = hackathon.getJudgeDashboardEndTime();

        if (now.isAfter(judgeRatingWithGracePeriod)) {
            return new ResponseEntity<>("Idea Rating has ended", HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> adminGettingUsers() {

        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);

        if (LocalDateTime.now().isAfter(hackathon.getIdeaPageEndTime())) {
            return new ResponseEntity<>(
                    "Idea Submission Phase is completed. Addition of Panels and Judges are not allowed!",
                    HttpStatus.FORBIDDEN);
        }

        return null;

    }

    public ResponseEntity<?> adminAcceptLocking() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);
        if (LocalDateTime.now().isAfter(hackathon.getIdeaPageEndTime())) {
            return new ResponseEntity<>(
                    "Idea Submission Phase is completed. Addition of Panels and Judges are not allowed!",
                    HttpStatus.FORBIDDEN);
        }

        return null;
    }

    public ResponseEntity<?> adminRejectLocking() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
        }

        Hackathon hackathon = hackathonRepo.findAll().get(0);
        if (LocalDateTime.now().isAfter(hackathon.getIdeaPageEndTime())) {
            return new ResponseEntity<>(
                    "Idea Submission Phase is completed. Addition of Panels and Judges are not allowed!",
                    HttpStatus.FORBIDDEN);
        }

        return null;
    }

    public ResponseEntity<?> resultPageLocking() {
        List<Hackathon> hackathons = hackathonRepo.findAll();
        if (hackathons.isEmpty()) {
            System.out.println("No hackathons found");
        }
        System.out.println("Checking for Finding top 3 Ideas");
        Hackathon hackathon = hackathonRepo.findAll().get(0);
        LocalDateTime now = LocalDateTime.now();
        if (now.isBefore(hackathon.getJudgeDashboardEndTime())) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm:ss a", Locale.ENGLISH);
            long hours = ChronoUnit.HOURS.between(now, hackathon.getJudgeDashboardEndTime());
            long minutes = ChronoUnit.MINUTES.between(now, hackathon.getJudgeDashboardEndTime()) % 60;
            long seconds = ChronoUnit.SECONDS.between(now, hackathon.getJudgeDashboardEndTime()) % 60;
            return new ResponseEntity<>(
                    "This page will be available in " + hours + " hours, " + minutes + " minutes, and "
                            + seconds
                            + " seconds. Start time: " + hackathon.getJudgeDashboardEndTime().format(formatter)
                            + " IST.",
                    HttpStatus.FORBIDDEN);
        }
        return null;
    }

}
