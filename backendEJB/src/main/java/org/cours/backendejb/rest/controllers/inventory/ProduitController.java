package org.cours.backendejb.rest.controllers.inventory;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.inventory.Produit;
import org.cours.backendejb.services.interfaces.inventory.ProduitService;
import java.util.List;

@Path("/inventory/produits")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProduitController {

    @EJB
    private ProduitService produitService;

    @GET
    public Response findAll() {
        List<Produit> produits = produitService.findAll();
        return Response.ok(produits).build();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Long id) {
        Produit produit = produitService.findById(id);
        if (produit == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(produit).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        List<Produit> produits = produitService.findPaginated(page, size);
        long total = produitService.count();
        return Response.ok()
                .entity(produits)
                .header("X-Total-Count", total)
                .build();
    }

    @GET
    @Path("/famille/{idFamille}")
    public Response findByFamille(@PathParam("idFamille") Long idFamille) {
        List<Produit> produits = produitService.findByFamille(idFamille);
        return Response.ok(produits).build();
    }

    @POST
    public Response create(Produit produit) {
        try {
            Produit created = produitService.create(produit);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Produit produit) {
        try {
            Produit updated = produitService.update(produit);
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
            produitService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        long count = produitService.count();
        return Response.ok(count).build();
    }
}
