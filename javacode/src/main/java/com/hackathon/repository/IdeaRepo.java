package com.hackathon.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hackathon.model.Idea;
import com.hackathon.model.Team;

@Repository
public interface IdeaRepo extends JpaRepository<Idea, Integer> {

    Idea findByIdeaId(int ideaId);

    Idea findByTeam(Team team);

    List<Idea> findByPanelistId(int panelistId);

    int countByDomain(String domain);

    List<Idea> findByDomain(String string);

    List<Idea> findByPanelistIdAndStatus(int panelistId, String string);

    List<Idea> findByStatus(String string);

    List<Idea> findTop3ByOrderByRatingsDesc();

    int countByStatus(String string);

    List<Idea> findAllByStatus(String string);
}
