package com.hackathon.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
//import org.springframework.mail.SimpleMailMessage;
//import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.hackathon.model.User;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    @Async
    public void sendRegistrationConfirmationEmail(User user) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());

        String role = user.getRole();
        String mailSubject = " ";
        String mailContent = " ";

        if ("Participant".equals(role)) {
            mailSubject = "Welcome to the Code Nexus Platform!";
            mailContent = "Dear " + user.getFullName() + ",\n\n"
                    + "Welcome to the Code Nexus Platform! Your registration is confirmed, and we're excited to have you on board.\n\n"
                    + "Start exploring challenges, collaborate with fellow innovators, and bring your ideas to life.\n\n"
                    + "Happy hacking!\n\n"
                    + "Best regards,\n"
                    + "Team Code Nexus";
        } else if ("Panelist".equals(role)) {
            mailSubject = "Welcome OnBoard , Distinguished , Panelist!";
            mailContent = "Dear " + user.getFullName() + ",\n\n"
                    + "Thank you for joining as a Panelist on the Code Nexus Platform. Your expertise is invaluable, and we look forward to your insights.\n\n"
                    + "We appreciate your commitment to fostering innovation and excellence.\n\n"
                    + "Best regards,\n"
                    + "Team Code Nexus";
        } else if ("Judge".equals(role)) {
            mailSubject = "Welcome OnBoard , Distinguished Judge!";
            mailContent = "Dear " + user.getFullName() + ",\n\n"
                    + "Thank you for joining as a Panelist on the Code Nexus Platform. Your expertise is invaluable, and we look forward to your insights.\n\n"
                    + "We appreciate your commitment to fostering innovation and excellence.\n\n"
                    + "Best regards,\n"
                    + "Team Code Nexus";
        }

        message.setSubject(mailSubject);
        message.setText(mailContent);

        javaMailSender.send(message);
    }

    @Async
    public void sendOTP(String email, String OTP) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("OTP for Password Reset from Code Nexus");
        message.setText("Your OTP for password reset is : " + OTP + "\n\n"
                + "Please do not share this OTP with anyone. If you did not request this, please ignore this email.");
        javaMailSender.send(message);
    }

    @Async
    public void sendAutoUser(String leaderName, String password, String email, String name, String teamName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Welcome to Code Nexus!");
        String mailContent = "Dear " + name + ",\n\n"
                + "Welcome to the Code Nexus Platform! Your registration is confirmed, and we're excited to have you on board.\n\n"
                + "Start exploring challenges, collaborate with fellow innovators, and bring your ideas to life.\n\n"
                + "Your default password is: " + password + ".\n\n"
                + "Created by: " + leaderName + "\n\n"
                + "Team Name: " + teamName + "\n\n"
                + "Please change your password after your first login.\n\n"
                + "Happy hacking!\n\n"
                + "Best regards,\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    @Async
    public void adminAcceptance(String password, String email, String name) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Welcome to Code Nexus!");
        String mailContent = "Dear " + name + ",\n\n"
                + "Welcome to the Code Nexus Platform! Your registration is confirmed, and we're excited to have you on board.\n\n"
                + "Start exploring challenges, collaborate with fellow innovators, and bring your ideas to life.\n\n"
                + "Your default password is: " + password + ".\n\n"
                + "Please change your password after your first login.\n\n"
                + "Happy hacking!\n\n"
                + "Best regards,\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    @Async
    public void adminRejection(String email, String name) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Code Nexus Registration Status");
        String mailContent = "Dear " + name + ",\n\n"
                + "We regret to inform you that your registration to the Code Nexus Platform has not been accepted at this time.\n\n"
                + "We encourage you to review our guidelines and apply again in the future.\n\n"
                + "Thank you for your interest in our platform.\n\n"
                + "Best regards,\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    @Async
    public void sendIdeaAcceptedEmail(String email, String name, String teamName, String ideaName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Idea Accepted for Final Round Implementation");
        String mailContent = "Dear " + name + ",\n\n"
                + "Congratulations! Your idea, " + ideaName + ", submitted by team " + teamName
                + ", has been accepted for final round implementation.\n\n"
                + "We're excited to see your idea come to life. Please prepare for the final round.\n\n"
                + "Best regards,\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    @Async
    public void sendIdeaRejectedEmail(String email, String name, String teamName, String ideaName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Idea Rejected");
        String mailContent = "Dear " + name + ",\n\n"
                + "We regret to inform you that your idea, " + ideaName + ", submitted by team " + teamName
                + ", has not been accepted for final round implementation.\n\n"
                + "We appreciate your effort and encourage you to keep innovating. Thank you for your participation.\n\n"
                + "Best regards,\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    public void sendEmail(String to, String subject, String message) {
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo(to);
        mailMessage.setSubject(subject);
        mailMessage.setText(message);
        javaMailSender.send(mailMessage);
    }

    @Async
    public void sendPanelDashboardStartEmail(String email, String fullName) {
        // TODO Auto-generated method stub
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Idea Review Started!");
        String mailContent = "Dear " + fullName + ",\n\n"
                + "The Idea Reviewing phase has started. Please login to the Code Nexus Platform to review the ideas.\n\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);

    }

    @Async
    public void sendFileSubmissionStartedEmail(String fullName, String email, String teamName) {
        // TODO Auto-generated method stub
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("File Submission phase for hackathon has started!");
        String mailContent = "Dear " + fullName + ",\n\n"
                + "The File Uploading phase has started. Please login to the Code Nexus Platform to submit the files.\n\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    @Async
    public void sendJudgeDashboardStartEmail(String email, String fullName) {
        // TODO Auto-generated method stub
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Idea Rating Started!");
        String mailContent = "Dear " + fullName + ",\n\n"
                + "The Idea Rating phase has started. Please login to the Code Nexus Platform to rate the ideas.\n\n"
                + "Team Code Nexus";
        message.setText(mailContent);
        javaMailSender.send(message);
    }

    @Async
    public void removeMember(String email, String fullName, String teamName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Sorry, You are removed from Team");
        String mailContent = "Dear " + fullName + ",\n\n"
                + "We regret to inform you that your are removed from " + teamName;

        message.setText(mailContent);
        javaMailSender.send(message);
    }

}