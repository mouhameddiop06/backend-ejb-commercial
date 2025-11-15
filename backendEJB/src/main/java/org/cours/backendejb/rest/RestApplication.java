package org.cours.backendejb.rest;

import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.core.Application;

/**
 * Configuration JAX-RS pour l'API REST
 * Toutes les ressources REST seront accessibles sous /api/*
 */
@ApplicationPath("/api")
public class RestApplication extends Application {
    // Configuration automatique par Jakarta EE
}
