package org.cours.backendejb.rest.controllers.pos;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.pos.Caisse;
import org.cours.backendejb.services.interfaces.pos.CaisseService;
import java.util.List;

@Path("/pos/caisses")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class CaisseController {

    @EJB
    private CaisseService caisseService;

    @GET
    public Response findAll() {
        List<Caisse> caisses = caisseService.findAll();
        return Response.ok(caisses).build();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Long id) {
        Caisse caisse = caisseService.findById(id);
        if (caisse == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(caisse).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        List<Caisse> caisses = caisseService.findPaginated(page, size);
        long total = caisseService.count();
        return Response.ok().entity(caisses).header("X-Total-Count", total).build();
    }

    @GET
    @Path("/boutique/{idBoutique}")
    public Response findByBoutique(@PathParam("idBoutique") Long idBoutique) {
        List<Caisse> caisses = caisseService.findByBoutique(idBoutique);
        return Response.ok(caisses).build();
    }

    @POST
    public Response create(Caisse caisse) {
        try {
            Caisse created = caisseService.create(caisse);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Caisse caisse) {
        try {
            Caisse updated = caisseService.update(caisse);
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
            caisseService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        return Response.ok(caisseService.count()).build();
    }
}
