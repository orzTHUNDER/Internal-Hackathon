package com.hackathon.service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.hackathon.DTO.CreateIdeaDTO;
import com.hackathon.DTO.EditTeamDTO;
import com.hackathon.DTO.Members;
import com.hackathon.model.Hackathon;
import com.hackathon.model.Idea;
import com.hackathon.model.Team;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.TeamRepo;
import com.hackathon.repository.UserRepo;

@Service
public class IdeaService {

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private TeamRepo teamRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private UserService userService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private HackathonRepo hackathonRepo;

    @Autowired
    private KeywordService keywordService;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @Autowired
    private HelperService helperService;

    private static final Logger logger = LoggerFactory.getLogger(IdeaService.class);

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    private final String defaultPassword = "";

    // ASSIGNING IDEAS LOGIC
    // private static int assignPanelist(int ideaId, int numPanelists, int
    // totalIdeas) {
    // if (numPanelists == 0) {
    // // No panelists, all ideas are unassigned (0)
    // return 0;
    // } else {
    // return (ideaId - 1) % numPanelists + 1;
    // }
    // }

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

    public ResponseEntity<?> createIdea(CreateIdeaDTO createIdeaDTO) {

        System.out.println(createIdeaDTO);

        String hashedPassword = passwordEncoder.encode(defaultPassword);

        Set<String> errors = new HashSet<>();

        // CreateTeamDTO saveTeam = createIdeaDTO.getTeam();

        if (teamRepo.existsByTeamName(createIdeaDTO.getTeamName())) {
            logger.debug("TEAM NAME ALREADY TAKEN");
            errors.add("Team name is already taken");
        }

        // FROM REQUEST
        List<Members> users = createIdeaDTO.getMembers().stream()
                .filter(member -> member.getFullName() != null && !member.getFullName().isEmpty()
                        && member.getEmail() != null && !member.getEmail().isEmpty())
                .collect(Collectors.toList());

        List<String> AlreadyEmail = new ArrayList<>();
        System.out.println(AlreadyEmail);
        boolean alreadyUsedEmail = false;
        for (Members member : users) {
            System.out.println(AlreadyEmail);
            if (AlreadyEmail.contains(member.getEmail())) {
                System.out.println("CONTAINS EMAIL>>>>>>>>>>>");
                alreadyUsedEmail = true;
                break;
            }
            AlreadyEmail.add(member.getEmail());
        }

        List<String> AlreadyIncedoID = new ArrayList<>();
        System.out.println(AlreadyIncedoID);
        boolean alreadyUsedIncedoID = false;
        for (Members member : users) {
            System.out.println(AlreadyIncedoID);
            if (AlreadyIncedoID.contains(member.getIncedoID())) {
                System.out.println("CONTAINS incedoID>>>>>>>>>>>");
                alreadyUsedIncedoID = true;
                break;
            }
            AlreadyIncedoID.add(member.getEmail());
        }

        if (alreadyUsedEmail) {
            errors.add("Email ID has been repeated");
        }
        if (alreadyUsedIncedoID) {
            errors.add("Incedo ID has been repeated");
        }

        boolean allNotInTeam = true;

        // ACTUAL USER THAT GOES TO TABLE
        // CONTAINS ALL USERS EVEN LEADER
        List<User> teamMembers = new ArrayList<User>();
        List<User> NewUser = new ArrayList<User>();

        int count = 1;
        for (Members user : users) {

            // LEADER's details
            // Setting the leader ID to the team object
            if (count == 1) {
                User lEmail = userRepo.findByEmail(user.getEmail());
                User lincedoID = userRepo.findByIncedoID(user.getIncedoID());
                if (lEmail.getTeam() != null) {
                    allNotInTeam = false;
                    errors.add(
                            "User " + lEmail.getEmail() + " is already in a team. Please check the Email or IncedoID");
                } else if (lincedoID.getTeam() != null) {
                    allNotInTeam = false;
                    errors.add("User with " + lincedoID.getIncedoID()
                            + "is already in a team. Please check the Email or IncedoID");
                } else {
                    createIdeaDTO.setLeaderId(lEmail.getUserId());
                    teamMembers.add(lEmail);
                }
            }
            if (count > 1) {
                if (userRepo.existsByEmail(user.getEmail())) {
                    User u = userRepo.findByEmail(user.getEmail());
                    User i = userRepo.findByIncedoID(user.getIncedoID());
                    if (u.getTeam() != null) {
                        allNotInTeam = false;
                        errors.add("User " + user.getEmail()
                                + " is already in a team. Please check the Email or IncedoID");

                    } else if (i.getTeam() != null) {
                        allNotInTeam = false;
                        errors.add("User " + user.getIncedoID()
                                + " is already in a team. Please check the Email or IncedoID");
                    } else {
                        // Already signed-up manually and not in a team
                        teamMembers.add(u);
                    }
                } else {
                    User temp = new User();
                    temp.setEmail(user.getEmail());
                    temp.setFullName(user.getFullName());
                    temp.setRole("Participant");
                    // temp.setPassword(hashedPassword);
                    teamMembers.add(temp);
                    NewUser.add(temp);
                }
            }
            count++;
        }

        if (allNotInTeam && errors.isEmpty()) {
            Team t = new Team(createIdeaDTO.getTeamName(), createIdeaDTO.getLeaderId(), teamMembers);
            // SETTING TEAM FOR LEADER

            User leader = userRepo.getById(t.getLeaderId());
            leader.setTeam(t);

            teamRepo.saveAndFlush(t);
            userRepo.saveAndFlush(leader);

            for (User u : teamMembers) {

                logger.debug(u.getEmail());

                u.setTeam(t);
                if (NewUser.contains(u)) {
                    String password = generatePassword();
                    logger.debug("email: {}", u.getEmail());
                    logger.debug("Plain text password: {}", password);
                    String hashedPassword1 = passwordEncoder.encode(password);
                    u.setPassword(hashedPassword1);
                    // emailService.sendAutoUser(leader.getFullName(), password,
                    // u.getEmail(), u.getFullName(), t.getTeamName());
                }
                userRepo.saveAndFlush(u);
            }

            Idea idea = new Idea();
            idea.setTeam(t);
            idea.setIdeaTitle(createIdeaDTO.getIdeaTitle());
            idea.setIdeaDescription(createIdeaDTO.getIdeaDescription());
            idea.setDomain(createIdeaDTO.getDomain());
            idea.setStatus("Submitted");

            ideaRepo.saveAndFlush(idea);

            keywordService.extractKeywords(idea, createIdeaDTO.getIdeaDescription(), false);

            // if (timelineEnabled == false) {
            // helperService.assignIdeasToPanel();
            // }

            // ideaRepo.saveAndFlush(idea);

            // String domain = idea.getDomain();
            // System.out.println("Domain: " + domain);

            // int numPanelists = userRepo.countByRoleAndStatus("Panelist", "Accepted");

            // // int totalIdeas = (int) ideaRepo.count();

            // int totalIdeas = (int) ideaRepo.countByStatus("submitted");

            // System.out.println("Number of ideas: " + totalIdeas);

            // List<Idea> ideas = ideaRepo.findByStatus("submitted");
            // if (ideas.size() > 0) {
            // ideas.forEach(idea1 -> {
            // System.out.println(idea1.getIdeaId());
            // });
            // }

            // System.out.println("Number of panelists: " + numPanelists);

            // List<User> panelists =
            // userRepo.findByRoleAndStatusOrderByUserIdAsc("Panelist", "Accepted");
            // if (panelists.size() > 0) {
            // panelists.forEach(panelist -> {
            // System.out.println(panelist.getUserId());
            // });
            // }

            // // for (User panelist : panelists) {
            // // System.out.println(panelist.getUserId());
            // // }

            // for (Idea idea1 : ideas) {

            // // idea1.setPanelistId(assignPanelist(idea1.getIdeaId(), numPanelists,
            // // totalIdeas));

            // if (panelists.size() == 0) {
            // idea1.setPanelistId(0);
            // } else {
            // int id = assignPanelist(idea1.getIdeaId(), numPanelists, totalIdeas);
            // System.out.println("assign ideas id: " + id);
            // System.out.println("panelists id: " + panelists.get(id - 1).getUserId());
            // idea1.setPanelistId(panelists.get(id - 1).getUserId());
            // }
            // ideaRepo.saveAndFlush(idea1);
            // }

            return ResponseEntity.ok("Idea submitted successfully");
        } else {
            return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
        }

    }

    public ResponseEntity<?> editIdea(EditTeamDTO team) {

        Set<String> errors = new HashSet<>();

        Integer ideaId = team.getIdeaId();

        if (ideaId == null || team == null) {
            return ResponseEntity.badRequest().body("Invalid request parameters");
        }
        Idea idea = ideaRepo.findByIdeaId(ideaId);
        String oldTeamName = idea.getTeam().getTeamName();

        if (ideaRepo.existsById(ideaId)) {
            if (teamRepo.existsByTeamName(team.getTeamName()) &&
                    (!oldTeamName.equals(team.getTeamName()))) {
                // return ResponseEntity.badRequest().body("team name aldready taken");
                errors.add("Team name is already taken");
            }
            List<Members> newTeamMembers = team.getMembers().stream()
                    .filter(member -> member.getFullName() != null &&
                            !member.getFullName().isEmpty()
                            && member.getEmail() != null && !member.getEmail().isEmpty())
                    .collect(Collectors.toList());

            // REPEATING EMAILS!!!!!!!
            List<String> Already = new ArrayList<>();
            System.out.println(Already);
            boolean alreadyUsed = false;
            for (Members member : newTeamMembers) {
                System.out.println(Already);
                if (Already.contains(member.getEmail())) {
                    System.out.println("CONTAINS>>>>>>>>>>>");
                    alreadyUsed = true;
                    break;
                }
                Already.add(member.getEmail());
            }

            if (alreadyUsed) {
                errors.add("Email ID has been repeated");
            }

            List<User> newTeamUsers = new ArrayList<>();

            for (Members members : newTeamMembers) {
                newTeamUsers.add(new User(members.getEmail(), members.getFullName()));
            }

            System.out.println("NEW USERS : " + newTeamUsers);
            String userEmail = null;
            boolean b = true;
            List<User> updateTeam = new ArrayList<>();
            Map<String, String> newUserSignUp = new HashMap<>();
            int count = 0;
            int leaderID = 0;
            for (Members m : newTeamMembers) {
                if (count == 0) {
                    leaderID = userRepo.findByEmail(m.getEmail()).getUserId();
                }
                if (count > 0) {
                    userEmail = m.getEmail();
                    if (userRepo.existsByEmail(userEmail)) {
                        User u = userRepo.findByEmail(userEmail);
                        if (u.getTeam() != null && u.getTeam().getLeaderId() != leaderID) {
                            b = false;
                            // return ResponseEntity.badRequest()
                            // .body("User " + userEmail + " is aldready in team of id " +
                            u.getTeamId();
                            errors.add("User " + userEmail + " is already in team");
                        } else {
                            updateTeam.add(u);
                        }
                    } else {
                        newUserSignUp.put(m.getEmail(), m.getFullName());
                    }
                }
                count++;
            }

            if (b && errors.isEmpty()) {
                Team t = teamRepo.findById(idea.getTeam().getTeamId()).orElse(null);
                t.setTeamName(team.getTeamName());
                List<User> oldUsers = userRepo.findAllByTeam(t);

                int leaderIndex = -1;
                for (int it = 0; it < oldUsers.size(); it++) {
                    if (oldUsers.get(it).getUserId() == t.getLeaderId()) {
                        leaderIndex = it;
                        break;
                    }
                }

                // Swap the first user with the leader if the first user is not the leader
                if (leaderIndex != -1 && leaderIndex != 0) {
                    User temp = oldUsers.get(0);
                    oldUsers.set(0, oldUsers.get(leaderIndex));
                    oldUsers.set(leaderIndex, temp);
                }

                System.out.println("OLD USERS: " + oldUsers);
                count = 0;
                // List<Members> oldMembers = new ArrayList<>();
                // for (User u : oldUsers) {

                // oldMembers.add(new Members(u.getFullName(), u.getEmail()));
                // if (count > 0) {
                // emailService.removeMember(u.getEmail(), u.getFullName(),
                // u.getTeam().getTeamName());
                // System.out.println(u.getFullName() + "removed");
                // u.setTeam(null);
                // }
                // count++;
                // }
                // List<Members> oldUsers = new ArrayList<>();
                List<User> removedMembers = new ArrayList<>(oldUsers);
                removedMembers.removeIf(
                        user -> newTeamUsers.stream().anyMatch(newUser -> newUser.getEmail().equals(user.getEmail())));

                for (User removMember : removedMembers) {
                    // oldMembers.add(new Members(u.getFullName(), u.getEmail()));
                    // if (count > 0) {

                    // u.setTeam(null);
                    // }
                    // count++;
                    User ur = userRepo.findByEmail(removMember.getEmail());

                    System.out
                            .println("removed" + removMember.getFullName() + "Team name " + ur.getTeam().getTeamName());

                    // emailService.removeMember(removMember.getEmail(), removMember.getFullName(),
                    // ur.getTeam().getTeamName());

                    ur.setTeam(null);
                    userRepo.saveAndFlush(ur);

                }

                // System.out.println("OLD MEMBERS: " + oldMembers);
                userRepo.saveAll(oldUsers);
                userRepo.flush();
                for (User u : updateTeam) {
                    u.setTeam(t);
                    userRepo.saveAll(updateTeam);
                    userRepo.flush();

                }
                String email = null;
                String name = null;
                for (Map.Entry<String, String> e : newUserSignUp.entrySet()) {
                    email = e.getKey();
                    name = e.getValue();
                    User a = new User();
                    a.setEmail(email);
                    a.setFullName(name);
                    String password = generatePassword();
                    logger.debug("email: {}", a.getEmail());
                    logger.debug("Plain text password: {}", password);
                    String hashedPassword = passwordEncoder.encode(password);
                    a.setPassword(hashedPassword);
                    a.setRole("Participant");
                    a.setPassword(hashedPassword);
                    // ResponseEntity<?> response = userService.signUp(a);
                    // if (response.getStatusCode().is2xxSuccessful()) {
                    // a.setTeam(t);
                    // userRepo.saveAndFlush(a);
                    // } else {
                    // return ResponseEntity.badRequest().body(response);
                    // }
                    a.setTeam(t);
                    userRepo.saveAndFlush(a);
                    // emailService.sendAutoUser(userRepo.findById(leaderID).get().getFullName(),
                    // password, email,
                    // name, t.getTeamName());
                }

                // idea.setIdeaDescription(team.getIdeaDescription());

                idea.setIdeaTitle(team.getIdeaTitle());

                idea.setDomain(team.getDomain());

                idea.setProjectLink(team.getProjectLink());

                logger.debug("NEW DESC : ", team.getIdeaDescription());
                logger.debug("OLD DESC : " + idea.getIdeaDescription());

                if (!(idea.getIdeaDescription().equals(team.getIdeaDescription()))) {
                    idea.setIdeaDescription(team.getIdeaDescription());
                    System.out.println("IDEA DESCRIPTION CHANGED");
                    keywordService.extractKeywords(idea, team.getIdeaDescription(), true);
                }

                // String oldDomain = idea.getDomain();

                else {
                    ideaRepo.saveAndFlush(idea);
                }

                // String newDomain = team.getDomain();
                // System.out.println(oldDomain + " " + newDomain);

                // Domain changed
                // System.out.println("DOMAIN CHANGED");
                // int numPanelists = userRepo.countByRole("Panelist");

                // int totalIdeas = (int) ideaRepo.countByStatus("submitted");
                // System.out.println("Number of ideas: " + totalIdeas);

                // List<Idea> ideas = ideaRepo.findByStatus("submitted");
                // if (ideas.size() > 0) {
                // ideas.forEach(idea1 -> {
                // System.out.println(idea1.getIdeaId());
                // });
                // }

                // System.out.println("Number of panelists: " + numPanelists);

                // List<User> panelists = userRepo.findByRoleOrderByUserIdAsc("Panelist");
                // if (panelists.size() > 0) {
                // panelists.forEach(panelist -> {
                // System.out.println(panelist.getUserId());
                // });
                // }

                // for (Idea idea1 : ideas) {

                // // idea1.setPanelistId(assignPanelist(idea1.getIdeaId(), numPanelists,
                // // totalIdeas));

                // if (panelists.size() == 0) {
                // idea1.setPanelistId(0);
                // } else {
                // int id = assignPanelist(idea1.getIdeaId(), numPanelists, totalIdeas);
                // System.out.println("assign ideas id: " + id);
                // System.out.println("panelists id: " + panelists.get(id - 1).getUserId());
                // idea1.setPanelistId(panelists.get(id - 1).getUserId());
                // }
                // ideaRepo.saveAndFlush(idea1);
                // }

                return ResponseEntity.ok("Idea edited successfully");

            } else {
                return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
            }
        } else {
            return ResponseEntity.badRequest().body("idea record not found");
        }

    }

}
