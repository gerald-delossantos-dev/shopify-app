namespace NovaBoost.Api.Models;
public abstract class Entity { public int Id { get; set; } public DateTime CreatedAt { get; set; } = DateTime.UtcNow; }
public class Store:Entity { public string Name {get;set;}=""; public string OwnerEmail {get;set;}=""; public string Plan {get;set;}="Free"; public bool IsPremium {get;set;} }
public class Product:Entity { public string Name {get;set;}=""; public string Sku {get;set;}=""; public decimal Price {get;set;} public int Stock {get;set;} public string ImageUrl {get;set;}=""; public string Status {get;set;}="Active"; }
public class Customer:Entity { public string Name {get;set;}=""; public string Email {get;set;}=""; public string Status {get;set;}="Active"; public decimal LifetimeValue {get;set;} }
public class Order:Entity { public string OrderNumber {get;set;}=""; public string CustomerName {get;set;}=""; public decimal Total {get;set;} public string Status {get;set;}="Paid"; }
public class Discount:Entity { public string Name {get;set;}=""; public string Code {get;set;}=""; public decimal Percent {get;set;} public string Status {get;set;}="Active"; }
public class Automation:Entity { public string Name {get;set;}=""; public string Trigger {get;set;}=""; public string Status {get;set;}="Active"; }
public class Activity:Entity { public string Icon {get;set;}=""; public string Title {get;set;}=""; public string TimeAgo {get;set;}=""; }
public class Payment:Entity { public string Provider {get;set;}="PayPal"; public string ProviderOrderId {get;set;}=""; public decimal Amount {get;set;} public string Status {get;set;}="Created"; }
public class AppUser:Entity { public string Name {get;set;}=""; public string Email {get;set;}=""; public string Role {get;set;}="Admin"; }
