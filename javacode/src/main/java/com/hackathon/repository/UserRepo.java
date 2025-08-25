package com.hackathon.repository;

import org.springframework.stereotype.Repository;

import com.hackathon.model.Team;
import com.hackathon.model.User;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {

    boolean existsByEmail(String email);

    User findByEmail(String email);

    User getById(Integer id);

    int countByRole(String role);

    List<User> findAllByTeam(Team team);

    List<User> findByRoleOrderByUserIdAsc(String role);

    int countByRoleAndDomain(String string, String string2);

    List<User> findByRoleAndDomainOrderByUserIdAsc(String string, String string2);

    List<User> findByRoleOrderByUserIdDesc(String string);

    List<User> findByRoleAndStatus(String string, String String);

    int countByRoleAndStatus(String string, String string2);

    List<User> findByRoleAndStatusOrderByUserIdAsc(String string, String string2);

    List<User> findByRole(String string);

    boolean existsByIncedoID(String incedoID);

    User findByIncedoID(String incedoID);

}
