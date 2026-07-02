@Service
public class ProductService {

    @Cacheable(value = "productCache", key = "#id")
    public Product getProductById(String id) {
        simulateSlowService();
        return productRepository.findById(id).orElse(null);
    }

    private void simulateSlowService() {
        try { Thread.sleep(2000); } catch (InterruptedException e) {}
    }
}
