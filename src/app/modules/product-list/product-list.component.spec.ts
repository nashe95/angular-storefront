import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { RouterTestingModule } from '@angular/router/testing';
import { ToastrService } from 'ngx-toastr';
import { addToCart } from '../store/cart.actions';
import { of, throwError } from 'rxjs';

// Mock the ToastrService
class MockToastrService {
  success = jasmine.createSpy('success');
}

// Mock the Store
class MockStore {
  dispatch = jasmine.createSpy('dispatch');
}

// Mock the HttpClient
class MockHttpClient {
  get = jasmine.createSpy('get').and.returnValue(of([]));
}

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let httpClient: jasmine.SpyObj<HttpClient>;
  let store: MockStore;
  let toastr: MockToastrService;
  
  const mockProducts = [
    {
      id: 1,
      title: 'Test Product 1',
      price: 100,
      description: 'Test Description 1',
      category: 'Test Category 1',
      image: 'test1.jpg'
    },
    {
      id: 2,
      title: 'Test Product 2',
      price: 200,
      description: 'Test Description 2',
      category: 'Test Category 2',
      image: 'test2.jpg'
    }
  ];
  
  // Create a mock HTTP client with a spy
  const createMockHttpClient = () => ({
    get: jasmine.createSpy('get').and.returnValue(of([...mockProducts]))
  });

  beforeEach(() => {
    // Create spies
    const httpClientSpy = createMockHttpClient();
    
    TestBed.configureTestingModule({
      imports: [
        ProductListComponent,
        RouterTestingModule
      ],
      providers: [
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: Store, useClass: MockStore },
        { provide: ToastrService, useClass: MockToastrService }
      ]
    });

    // Create component
    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    
    // Inject services
    httpClient = TestBed.inject(HttpClient) as jasmine.SpyObj<HttpClient>;
    store = TestBed.inject(Store) as unknown as MockStore;
    toastr = TestBed.inject(ToastrService) as unknown as MockToastrService;
  });

  afterEach(() => {
    // Clean up any spies
    if (httpClient) {
      (httpClient.get as jasmine.Spy).calls.reset();
    }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch products on init', () => {
    // Setup the HTTP client to return mock products
    (httpClient.get as jasmine.Spy).and.returnValue(of([...mockProducts]));
    
    // Trigger ngOnInit
    fixture.detectChanges();
    
    // Verify the HTTP request was made
    expect(httpClient.get).toHaveBeenCalledWith('https://fakestoreapi.com/products');
    
    // Verify that the products were set correctly
    expect(component.products).toEqual(mockProducts);
  });

  it('should handle error when fetching products', () => {
    // Setup the HTTP client to return an error
    const errorResponse = new ErrorEvent('Network error');
    (httpClient.get as jasmine.Spy).and.returnValue(
      throwError(() => ({
        status: 0,
        error: errorResponse,
        message: 'Network error'
      }))
    );
    
    // Trigger ngOnInit
    fixture.detectChanges();
    
    // The component should handle the error gracefully
    expect(component.products).toEqual([]);
  });

  it('should add product to cart', () => {
    // First, set up the products
    component.products = [...mockProducts];
    const testProduct = mockProducts[0];
    
    // Call the method
    component.addToCart(testProduct);
    
    // Verify the store dispatch was called with the correct action
    expect(store.dispatch).toHaveBeenCalledWith(addToCart({ product: testProduct }));
    
    // Verify the success toast was shown
    expect(toastr.success).toHaveBeenCalledWith(`${testProduct.title} added to cart`);
  });

  it('should unsubscribe from observables on destroy', () => {
    // Setup the HTTP client
    (httpClient.get as jasmine.Spy).and.returnValue(of([...mockProducts]));
    
    // Trigger ngOnInit to set up subscriptions
    fixture.detectChanges();
    
    // Spy on the destroy$ subject
    const nextSpy = spyOn(component['destroy$'], 'next');
    const completeSpy = spyOn(component['destroy$'], 'complete');
    
    // Call ngOnDestroy
    component.ngOnDestroy();
    
    // Verify the destroy$ subject was properly completed
    expect(nextSpy).toHaveBeenCalled();
    expect(completeSpy).toHaveBeenCalled();
  });
});
