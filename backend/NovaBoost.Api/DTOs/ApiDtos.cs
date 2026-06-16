namespace NovaBoost.Api.DTOs;
public record ApiResponse<T>(bool Success,T? Data,string? Error=null);
public record MetricDto(string Label,string Value,decimal Trend,string Icon);
public record DashboardDto(List<MetricDto> Metrics, object[] TopProducts, object[] RecentOrders, object[] Activities);
