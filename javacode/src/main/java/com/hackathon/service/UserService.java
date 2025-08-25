package com.hackathon.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;

import org.hibernate.Hibernate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.hackathon.DTO.ApplyDTO;
import com.hackathon.DTO.CreateIdeaDTO;
import com.hackathon.DTO.CreateTeamDTO;
import com.hackathon.DTO.LogInDTO;
import com.hackathon.DTO.Members;
import com.hackathon.DTO.PasswordDto;
import com.hackathon.config.JwtTokenProvider;
import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.Team;
import com.hackathon.model.Idea;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.TeamRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.UserRepo;

///COMMENTED

@Service
public class UserService {

    @Autowired
    private UserRepo userRepository;

    @Autowired
    private TeamRepo teamRepo;

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private EmailService emailService;

    @Autowired
    private HackathonRepo hackathonRepo;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public static int assignPanelist(int ideaId, int numPanelists, int totalIdeas) {
        if (numPanelists == 0) {
            // No panelists, all ideas are unassigned (0)
            return 0;
        } else {
            return (ideaId - 1) % numPanelists + 1;
        }
    }

    public ResponseEntity<?> signUp(User user) {

        System.out.println(user);

        System.out.println("----------------------------------------------------");
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.badRequest().body("Email is already in use");
        }

        if (userRepository.existsByIncedoID(user.getIncedoID())) {
            return ResponseEntity.badRequest().body("IncedoID is already in use");
        }

        String hashedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(hashedPassword);

        // Save the user to the database
        userRepository.saveAndFlush(user);

        // emailService.sendRegistrationConfirmationEmail(user);

        // if (savedUser.getRole().equals("Panelist")) {

        // // String domain = savedUser.getDomain();
        // // System.out.println("domain: " + domain);

        // int numPanelists = userRepository.countByRole("Panelist");

        // int totalIdeas = (int) ideaRepo.countByStatus("submitted");
        // System.out.println("Number of ideas: " + totalIdeas);

        // List<Idea> ideas = ideaRepo.findByStatus("submitted");
        // if (ideas.size() > 0) {
        // ideas.forEach(idea1 -> {
        // System.out.println(idea1.getIdeaId());
        // });
        // }

        // System.out.println("Number of panelists: " + numPanelists);

        // List<User> panelists = userRepository.findByRoleOrderByUserIdAsc("Panelist");
        // if (panelists.size() > 0) {
        // panelists.forEach(panelist -> {
        // System.out.println(panelist.getUserId());
        // });
        // }

        // for (Idea idea1 : ideas) {

        // if (panelists.size() == 0) {
        // idea1.setPanelistId(0);
        // } else {
        // int id = assignPanelist(idea1.getIdeaId(), numPanelists, totalIdeas);
        // System.out.println("id: " + id);
        // System.out.println("panelistId: " + panelists.get(id - 1).getUserId());
        // idea1.setPanelistId(panelists.get(id - 1).getUserId());
        // }
        // ideaRepo.saveAndFlush(idea1);
        // }
        // }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Signup Successfull! Please check your email for confirmation.");

        System.out.println("----------------------------------------------------");
        return ResponseEntity.ok(response);
    }

    public ResponseEntity<?> apply(ApplyDTO applyDTO) {
        if (userRepository.existsByEmail(applyDTO.getEmail())) {
            return ResponseEntity.badRequest().body("Email is already in use");
        }

        if (userRepository.existsByIncedoID(applyDTO.getIncedoID())) {
            return ResponseEntity.badRequest().body("IncedoID is already in use");
        }

        User user = new User();
        user.setFullName(applyDTO.getFullName());
        user.setEmail(applyDTO.getEmail());
        user.setRole(applyDTO.getRole());
        user.setExperience(applyDTO.getExperience());
        user.setDomain(applyDTO.getDomain());
        user.setStatus("Pending");
        user.setIncedoID(applyDTO.getIncedoID());

        userRepository.saveAndFlush(user);

        return ResponseEntity.ok("Application submitted successfully");
    }

    public ResponseEntity<?> login(LogInDTO logInDTO) {

        System.out.println("LOGIN : " + LocalDateTime.now());

        if (userRepository.existsByEmail(logInDTO.getEmail())) {
            User u = userRepository.findByEmail(logInDTO.getEmail());
            System.out.println(u);
            // if (logInDTO.getPasswordChange() == 1) {
            // u.setPassword(passwordEncoder.encode(logInDTO.getPassword()));
            // userRepository.saveAndFlush(u);
            // Map<String, Object> response = new HashMap<>();
            // response.put("message", "Login Successfull!");
            // response.put("user", u);
            // return ResponseEntity.ok(response);
            // }

            if (passwordEncoder.matches(logInDTO.getPassword(), u.getPassword()) == true) {
                User tokenUser = userRepository.findByEmail(logInDTO.getEmail());

                JwtTokenProvider jwtTokenProvider = new JwtTokenProvider();
                String token = jwtTokenProvider.generateToken(tokenUser);

                // ResponseCookie cookie = ResponseCookie.from("token", token)
                // .httpOnly(true)
                // .secure(false) // Send cookie only over HTTPS connections
                // .path("/") // Set cookie path to root (adjust if needed)
                // .maxAge(3600) // Set cookie expiration (1 hour)
                // .build();

                Map<String, Object> response = new HashMap<>();
                response.put("message", "Login Successfull!");
                response.put("user", u);
                response.put("token", token);

                return ResponseEntity.ok().body(response);

                // return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.badRequest().body("Invalid credentials");
            }
        } else {
            return ResponseEntity.badRequest().body("Invalid credentials");
        }
    }

    public List<User> retriveAllUser() {
        return userRepository.findAll();
    }

    public ResponseEntity<?> userCheck(int id) {

        User u = userRepository.findById(id).get();

        List<String> errorsList = new ArrayList<>();

        // HANDLE THE CASE WHERE THE TIMELINE IS IN JUDGE PAGE

        if (u.getTeam() == null) {
            return ResponseEntity.ok("New User");
        }
        Team t = teamRepo.findById(u.getTeamId()).get();
        boolean isLeader = t.getLeaderId() == u.getUserId();
        Idea i = ideaRepo.findByTeam(t);
        String status = i.getStatus();
        Map<String, Object> response = new HashMap<>();

        // CreateTeamDTO createTeamDTO = new CreateTeamDTO();
        // createTeamDTO.setTeamName(t.getTeamName());
        // createTeamDTO.setLeaderId(t.getLeaderId());

        List<User> users = t.getMembers();
        List<Members> members = new ArrayList<>();

        // Finding the index of the leader, Since. the list is random and we need to
        // place the 0th index with leader
        int leaderIndex = -1;
        for (int it = 0; it < users.size(); it++) {
            if (users.get(it).getUserId() == t.getLeaderId()) {
                leaderIndex = it;
                break;
            }
        }

        // Swap the first user with the leader if the first user is not the leader
        if (leaderIndex != -1 && leaderIndex != 0) {
            User temp = users.get(0);
            users.set(0, users.get(leaderIndex));
            users.set(leaderIndex, temp);
        }

        for (User user : users) {
            Members member = new Members();
            member.setEmail(user.getEmail());
            member.setFullName(user.getFullName());
            members.add(member);
        }

        // createTeamDTO.setMembers(members);

        CreateIdeaDTO createIdeaDTO = new CreateIdeaDTO();
        createIdeaDTO.setTeamName(t.getTeamName());
        createIdeaDTO.setLeaderId(t.getLeaderId());
        createIdeaDTO.setMembers(members);
        createIdeaDTO.setIdeaTitle(i.getIdeaTitle());
        createIdeaDTO.setIdeaDescription(i.getIdeaDescription());
        createIdeaDTO.setDomain(i.getDomain());

        response.put("idea", createIdeaDTO);
        response.put("isLeader", isLeader);
        response.put("status", status);
        response.put("ideaId", i.getIdeaId());
        response.put("projectLink", i.getProjectLink());
        return ResponseEntity.ok(response);
    }

    public ResponseEntity<?> forgotPassword(String email) {

        if (!(userRepository.existsByEmail(email))) {
            return ResponseEntity.badRequest().body("Email Does not Exist!");
        }
        Random random = new Random();
        String otp = String.valueOf(10000 + random.nextInt(90000));

        User u = userRepository.findByEmail(email);
        u.setOtp(otp);
        userRepository.saveAndFlush(u);
        // emailService.sendOTP(email, otp);
        return ResponseEntity.ok("OTP sent to your email");

    }

    public ResponseEntity<?> PasswordChange(PasswordDto pd) {
        User u = userRepository.findByEmail(pd.getEmail());

        if (u == null) {
            return ResponseEntity.badRequest().body("Email does not exist");
        }
        if (u.getOtp() == null) {
            return ResponseEntity.badRequest().body("otp is not validated");
        }
        if (u.getOtp().equals("Default@123")) {
            String hashedPassword = passwordEncoder.encode(pd.getPassword());
            u.setPassword(hashedPassword);

            // userRepository.saveAndFlush(u);
            u.setOtp(null);
            userRepository.saveAndFlush(u);
            return ResponseEntity.ok("Password changed succesfully");
        } else {
            return ResponseEntity.badRequest().body("otp is not validated");
        }

    }

    public ResponseEntity<?> validatePassword(String email, String otp) {
        // TODO Auto-generated method stub
        User u = userRepository.findByEmail(email);
        if (u == null) {
            return ResponseEntity.badRequest().body("Email does not exist");

        }

        if (!otp.equals(u.getOtp())) {
            System.out.println(u.getOtp());
            System.out.println(otp);
            return ResponseEntity.badRequest().body("Invalid otp");
        }

        u.setOtp("Default@123");
        userRepository.saveAndFlush(u);
        return ResponseEntity.ok("Otp is validated");
    }

    // public ResponseEntity<?> PasswordChange(String email) {

    // if (!(userRepository.existsByEmail(email))) {
    // return ResponseEntity.badRequest().body("Email does not exist");
    // }
    // Random random = new Random();
    // int otp = 100000 + random.nextInt(900000);
    // String otpStr = String.valueOf(otp);

    // emailService.sendOTP(email, otpStr);

    // return ResponseEntity.ok("OTP sent to your email");

    // }

}
