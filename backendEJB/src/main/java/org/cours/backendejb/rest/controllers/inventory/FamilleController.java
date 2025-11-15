package org.cours.backendejb.rest.controllers.inventory;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.inventory.Famille;
import org.cours.backendejb.services.interfaces.inventory.FamilleService;
import java.util.List;

@Path("/inventory/familles")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class FamilleController {

    @EJB
    private FamilleService familleService;

    @GET
    public Response findAll() {
        List<Famille> familles = familleService.findAll();
        return Response.ok(familles).build();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Long id) {
        Famille famille = familleService.findById(id);
        if (famille == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(famille).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        List<Famille> familles = familleService.findPaginated(page, size);
        long total = familleService.count();
        return Response.ok()
                .entity(familles)
                .header("X-Total-Count", total)
                .build();
    }

    @GET
    @Path("/catalogue/{idCatalogue}")
    public Response findByCatalogue(@PathParam("idCatalogue") Long idCatalogue) {
        List<Famille> familles = familleService.findByCatalogue(idCatalogue);
        return Response.ok(familles).build();
    }

    @POST
    public Response create(Famille famille) {
        try {
            Famille created = familleService.create(famille);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Famille famille) {
        try {
            Famille updated = familleService.update(famille);
            return Response.ok(updated).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @DELETE
    @Path("/{id}")
    public Response delete(@PathParam("id") Long id) {
        try {
            familleService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        long count = familleService.count();
        return Response.ok(count).build();
    }
}
