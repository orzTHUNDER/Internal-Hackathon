package com.hackathon.config;

import java.util.ArrayList;
import java.util.List;

public class TokenBlacklist {
    private static List<String> blacklist = new ArrayList<>();

    public static void addToBlacklist(String token) {
        blacklist.add(token);
    }

    public static boolean isBlacklisted(String token) {
        return blacklist.contains(token);
    }
}