package com.hackathon.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.UserRepo;

@Service
public class AdminService {

	@Autowired
	private UserRepo userRepo;

	@Autowired
	private EmailService emailService;

	@Autowired
	private HackathonRepo hackathonRepo;

	@Value("${app.timeline.enabled}")
	private boolean timelineEnabled;

	@Autowired
	private IdeaRepo ideaRepo;

	@Autowired
	private HelperService helperService;

	private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

	private Logger logger = LoggerFactory.getLogger(AdminService.class);

	public ResponseEntity<?> getPendingUsersByRole() {

		List<User> pendingPanelists = userRepo.findByRoleAndStatus("Panelist", "Pending");
		List<User> pendingJudges = userRepo.findByRoleAndStatus("Judge", "Pending");

		Map<String, List<User>> roleUserMap = new HashMap<>();
		roleUserMap.put("Panelist", pendingPanelists);
		roleUserMap.put("Judge", pendingJudges);

		return ResponseEntity.ok(roleUserMap);
	}

	public ResponseEntity<?> acceptedstatus(List<Integer> userIds) {

		for (Integer userId : userIds) {
			// process each user ID
			Optional<User> user = userRepo.findById(userId);
			if (user.isPresent()) {
				if ("Pending".equals(user.get().getStatus())) {
					// If status is changed from pending to accepted
					user.get().setStatus("Accepted");
					String generatedPassword = generatePassword(); // Example method to generate random password
					logger.debug("email: {}", user.get().getEmail());
					logger.debug("Plain text password: {}", generatedPassword);
					String hashedPassword = passwordEncoder.encode(generatedPassword);
					user.get().setPassword(hashedPassword);
					// user.get().setPassword(generatedPassword);

					userRepo.saveAndFlush(user.get());

					emailService.adminAcceptance(generatedPassword, user.get().getEmail(),
							user.get().getFullName());

					if (user.get().getRole().equals("Panelist")) {

						if (timelineEnabled == false) {
							helperService.assignIdeasToPanel();
						}

					}

				}
			}

		}
		return ResponseEntity.ok("User's status Accepted successfully");
	}

	public ResponseEntity<?> rejectstatus(List<Integer> userIds) {

		for (Integer userId : userIds) {
			Optional<User> user = userRepo.findById(userId);
			if (user.isPresent()) {
				if ("Pending".equals(user.get().getStatus())) {
					// If status is changed from pending to accepted
					// emailService.adminRejection(user.get().getEmail(), user.get().getFullName());
					userRepo.delete(user.get());
				}
			}
		}

		return ResponseEntity.ok("User's status Rejected successfully");
	}

	private static String generatePassword() {
		String upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
		String lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";
		String numbers = "0123456789";
		String specialCharacters = "!@#$%^&*()_-+=<>?/{}~|";
		String combinedChars = upperCaseLetters + lowerCaseLetters + numbers + specialCharacters;
		Random random = new Random();
		StringBuilder sb = new StringBuilder(10);

		// Generate one random uppercase letter
		sb.append(upperCaseLetters.charAt(random.nextInt(upperCaseLetters.length())));

		// Generate one random special character
		sb.append(specialCharacters.charAt(random.nextInt(specialCharacters.length())));

		// Generate the rest of the characters randomly
		for (int i = 2; i < 10; i++) {
			sb.append(combinedChars.charAt(random.nextInt(combinedChars.length())));
		}

		System.out.println(sb.toString());
		return sb.toString();
	}

	public ResponseEntity<?> HackathonTimeline(Hackathon hackathon) {

		if (hackathonRepo.existsByHackathonName(hackathon.getHackathonName())) {
			System.out.println("-------------------------------" + hackathon.getHackathonName());
			Hackathon updateHackathon = hackathonRepo.findByHackathonName(hackathon.getHackathonName());
			updateHackathon.setHackathonStartTime(hackathon.getHackathonStartTime());
			updateHackathon.setHackathonEndTime(hackathon.getHackathonEndTime());
			updateHackathon.setIdeaPageStartTime(hackathon.getIdeaPageStartTime());
			updateHackathon.setIdeaPageEndTime(hackathon.getIdeaPageEndTime());
			updateHackathon.setPanelDashboardStartTime(hackathon.getPanelDashboardStartTime());
			updateHackathon.setPanelDashboardEndTime(hackathon.getPanelDashboardEndTime());
			updateHackathon.setFileSubmissionStartTime(hackathon.getFileSubmissionStartTime());
			updateHackathon.setFileSubmissionEndTime(hackathon.getFileSubmissionEndTime());
			updateHackathon.setJudgeDashboardStartTime(hackathon.getJudgeDashboardStartTime());
			updateHackathon.setJudgeDashboardEndTime(hackathon.getJudgeDashboardEndTime());
			hackathonRepo.saveAndFlush(updateHackathon);
			return ResponseEntity.ok("Successfully updated Hackathon timeline");
		}

		LocalDateTime hackathonStartTime = hackathon.getHackathonStartTime();
		LocalDateTime hackathonEndTime = hackathon.getHackathonEndTime();
		LocalDateTime ideaPageStartTime = hackathon.getIdeaPageStartTime();
		LocalDateTime ideaPageEndTime = hackathon.getIdeaPageEndTime();
		LocalDateTime panelDashboardStartTime = hackathon.getPanelDashboardStartTime();
		LocalDateTime panelDashboardEndTime = hackathon.getPanelDashboardEndTime();
		LocalDateTime judgeDashboardStartTime = hackathon.getJudgeDashboardStartTime();
		LocalDateTime judgeDashboardEndTime = hackathon.getJudgeDashboardEndTime();
		LocalDateTime fileSubmissionStartTime = hackathon.getFileSubmissionStartTime();
		LocalDateTime fileSubmissionEndTime = hackathon.getFileSubmissionEndTime();

		Hackathon newHackathon = new Hackathon(hackathon.getHackathonName(), (hackathonStartTime),
				(hackathonEndTime), (ideaPageStartTime),
				(ideaPageEndTime), (panelDashboardStartTime), (panelDashboardEndTime), fileSubmissionStartTime,
				fileSubmissionEndTime, (judgeDashboardStartTime),
				(judgeDashboardEndTime));

		hackathonRepo.saveAndFlush(newHackathon);

		return ResponseEntity.ok("Successfully set Hackathon timeline");
	}

	public ResponseEntity<?> getHackathonDetails() {
		return ResponseEntity.ok(hackathonRepo.findAll());
	}

}
