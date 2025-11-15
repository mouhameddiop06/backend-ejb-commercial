package org.cours.backendejb.rest.controllers.pos;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.pos.Boutique;
import org.cours.backendejb.services.interfaces.pos.BoutiqueService;
import java.util.List;

@Path("/pos/boutiques")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class BoutiqueController {

    @EJB
    private BoutiqueService boutiqueService;

    @GET
    public Response findAll() {
        List<Boutique> boutiques = boutiqueService.findAll();
        return Response.ok(boutiques).build();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Long id) {
        Boutique boutique = boutiqueService.findById(id);
        if (boutique == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(boutique).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        List<Boutique> boutiques = boutiqueService.findPaginated(page, size);
        long total = boutiqueService.count();
        return Response.ok().entity(boutiques).header("X-Total-Count", total).build();
    }

    @POST
    public Response create(Boutique boutique) {
        try {
            Boutique created = boutiqueService.create(boutique);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Boutique boutique) {
        try {
            Boutique updated = boutiqueService.update(boutique);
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
            boutiqueService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        return Response.ok(boutiqueService.count()).build();
    }
}
