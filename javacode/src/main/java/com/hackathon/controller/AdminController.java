package com.hackathon.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.hackathon.model.Hackathon;
import com.hackathon.model.User;
import com.hackathon.service.AdminService;
import com.hackathon.service.TimeLineService;

@RestController
public class AdminController {

	@Autowired
	private AdminService adminService;

	@Autowired
	private TimeLineService timeLineService;

	@Value("${app.timeline.enabled}")
	private boolean timelineEnabled;

	@GetMapping("userstatus")
	public ResponseEntity<?> pendinguserStatus() {

		if (timelineEnabled) {
			ResponseEntity response = timeLineService.adminGettingUsers();
			if (response != null) {
				return response;
			} else {
				return adminService.getPendingUsersByRole();
			}
		}

		return adminService.getPendingUsersByRole();
	}

	@PutMapping("acceptstatus")
	public ResponseEntity<?> statusAcceptance(@RequestBody List<Integer> userIds) {

		if (timelineEnabled) {
			ResponseEntity response = timeLineService.adminAcceptLocking();
			if (response != null) {
				return response;
			} else {
				return adminService.acceptedstatus(userIds);
			}
		}

		return adminService.acceptedstatus(userIds);
	}

	@PutMapping("rejectstatus")
	public ResponseEntity<?> statusRejection(@RequestBody List<Integer> userIds) {

		if (timelineEnabled) {
			ResponseEntity response = timeLineService.adminRejectLocking();
			if (response != null) {
				return response;
			} else {
				return adminService.rejectstatus(userIds);
			}
		}

		return adminService.rejectstatus(userIds);
	}

	@GetMapping("admin/hackathonTimeline")
	public ResponseEntity<?> getHackathonDetails() {
		return adminService.getHackathonDetails();
	}

	@GetMapping("hackathonTimeline")
	public ResponseEntity<?> getHackathonDetailsForHomePage() {
		return adminService.getHackathonDetails();
	}

	@PostMapping("admin/hackathonTimeline")
	public ResponseEntity<?> HackathonTimeline(@RequestBody Hackathon hackathon) {

		System.out.println("Hackathon Timeline" + hackathon);
		// TODO: process POST request

		return adminService.HackathonTimeline(hackathon);
	}

}
