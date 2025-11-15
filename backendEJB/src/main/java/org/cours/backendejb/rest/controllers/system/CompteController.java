package org.cours.backendejb.rest.controllers.system;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.system.Compte;
import org.cours.backendejb.rest.annotations.RequiresPermission;
import org.cours.backendejb.services.interfaces.system.CompteService;
import java.util.List;
import java.util.Optional;

@Path("/system/comptes")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class CompteController {

    @EJB
    private CompteService compteService;

    @GET
    @RequiresPermission({"ALL", "VIEW_COMPTE", "MANAGE_COMPTE"})
    public Response findAll() {
        List<Compte> comptes = compteService.findAll();
        return Response.ok(comptes).build();
    }

    @GET
    @Path("/{id}")
    @RequiresPermission({"ALL", "VIEW_COMPTE", "MANAGE_COMPTE"})
    public Response findById(@PathParam("id") Integer id) {
        Optional<Compte> compte = compteService.findById(id);
        if (compte.isEmpty()) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(compte.get()).build();
    }

    @GET
    @Path("/identifiant/{identifiant}")
    @RequiresPermission({"ALL", "VIEW_COMPTE", "MANAGE_COMPTE"})
    public Response findByIdentifiant(@PathParam("identifiant") String identifiant) {
        Optional<Compte> compte = compteService.findByIdentifiant(identifiant);
        if (compte.isEmpty()) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(compte.get()).build();
    }

    @POST
    @RequiresPermission({"ALL", "CREATE_COMPTE", "MANAGE_COMPTE"})
    public Response create(Compte compte) {
        try {
            Compte created = compteService.create(compte);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    @RequiresPermission({"ALL", "UPDATE_COMPTE", "MANAGE_COMPTE"})
    public Response update(@PathParam("id") Integer id, Compte compte) {
        try {
            Compte updated = compteService.update(compte);
            return Response.ok(updated).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @DELETE
    @Path("/{id}")
    @RequiresPermission({"ALL", "DELETE_COMPTE", "MANAGE_COMPTE"})
    public Response delete(@PathParam("id") Integer id) {
        try {
            compteService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }
}
