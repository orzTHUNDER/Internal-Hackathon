package com.hackathon.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.hackathon.model.Idea;
import com.hackathon.model.User;
import com.hackathon.repository.IdeaRepo;
import com.hackathon.repository.UserRepo;

@Service
public class HelperService {

    private static int assignPanelist(int ideaId, int numPanelists, int totalIdeas) {
        if (numPanelists == 0) {
            // No panelists, all ideas are unassigned (0)
            return 0;
        } else {
            return (ideaId - 1) % numPanelists + 1;
        }
    }

    @Autowired
    private IdeaRepo ideaRepo;

    @Autowired
    private UserRepo userRepo;

    @Async
    public void assignIdeasToPanel() {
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
                System.out.println(idea1);
                ideaRepo.saveAndFlush(idea1);
            } else {
                int id = assignPanelist(idea1.getIdeaId(), numPanelists, totalIdeas);
                System.out.println("assign ideas id: " + id);
                int panelistID = panelists.get(id - 1).getUserId();
                System.out.println("panelists id: " + panelistID);
                idea1.setPanelistId(panelistID);
                System.out.println(idea1);
                ideaRepo.saveAndFlush(idea1);
            }

        }
    }

}
