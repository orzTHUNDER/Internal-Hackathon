package com.hackathon.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hackathon.model.Rating;

public interface RatingRepo extends JpaRepository<Rating, Integer> {

    List<Rating> findByJudgeId(int judgeId);

    int countByIdeaId(int ideaId);

}
